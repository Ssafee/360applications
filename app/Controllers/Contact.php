<?php

namespace App\Controllers;

use CodeIgniter\HTTP\ResponseInterface;
use RuntimeException;

class Contact extends BaseController
{
    public const INTERESTS  = ['Web application', 'Mobile application', 'Web and mobile', 'Something else'];
    private const THANKS    = 'Thank you. We will be in touch.';
    private const FAILED    = 'Could not send your message. Try again.';

    public function store(): ResponseInterface
    {
        // Slows down anyone trying to flood the inbox: 5 attempts a minute per address.
        $key = 'contact-' . hash('sha256', $this->request->getIPAddress());
        if (! service('throttler')->check($key, 5, MINUTE)) {
            return $this->reply(false, 'Too many attempts. Please wait a minute and try again.', 429);
        }

        // Honeypot: people never see this field, so only bots fill it in.
        if ($this->input('website_url') !== '') {
            return $this->reply(true, self::THANKS);
        }

        $name     = $this->clean($this->input('name'), 80);
        $email    = strtolower($this->input('email'));
        $phone    = $this->clean($this->input('phone'), 30);
        $company  = $this->clean($this->input('company'), 100);
        $interest = $this->input('interest');
        $message  = $this->clean($this->input('message'), 2000);

        if ($name === '') {
            return $this->reply(false, 'Enter your name.', 422);
        }
        if (strlen($email) > 254 || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
            return $this->reply(false, 'Enter a valid email address.', 422);
        }
        if ($phone !== '' && preg_match('/^[0-9+()\-. ]{5,30}$/', $phone) !== 1) {
            return $this->reply(false, 'Enter a valid phone number or leave it empty.', 422);
        }
        if (! in_array($interest, self::INTERESTS, true)) {
            return $this->reply(false, 'Choose what you are interested in.', 422);
        }
        if ($message === '') {
            return $this->reply(false, 'Tell us about your project.', 422);
        }

        try {
            $saved = service('inquiryStore')->add([
                'name'         => $name,
                'email'        => $email,
                'phone'        => $phone,
                'company'      => $company,
                'interest'     => $interest,
                'message'      => $message,
                'submitted_at' => gmdate('c'),
            ]);
        } catch (RuntimeException $e) {
            log_message('error', 'Contact form: {message}', ['message' => $e->getMessage()]);

            return $this->reply(false, self::FAILED, 500);
        }

        return $saved ? $this->reply(true, self::THANKS) : $this->reply(false, self::FAILED, 503);
    }

    private function input(string $key): string
    {
        $value = $this->request->getPost($key);

        return is_string($value) ? trim($value) : '';
    }

    private function clean(string $value, int $max): string
    {
        $value = trim(strip_tags($value));
        $value = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F]/', '', $value) ?? '';

        return mb_substr($value, 0, $max);
    }

    /**
     * JSON for the page script, a redirect for browsers without JavaScript.
     */
    private function reply(bool $ok, string $message, int $status = 200): ResponseInterface
    {
        if ($this->request->isAJAX() || str_contains($this->request->getHeaderLine('Accept'), 'application/json')) {
            return $this->response->setStatusCode($status)->setJSON(['ok' => $ok, 'message' => $message]);
        }

        return redirect()->to(site_url('/') . '?saved=' . ($ok ? '1' : '0') . '#contact', 303);
    }
}
