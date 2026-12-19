<?php

use App\Libraries\InquiryStore;
use CodeIgniter\Test\CIUnitTestCase;
use CodeIgniter\Test\FeatureTestTrait;
use Config\Services;

/**
 * @internal
 */
final class SiteTest extends CIUnitTestCase
{
    use FeatureTestTrait;

    private string $file;

    protected function setUp(): void
    {
        parent::setUp();
        $this->file = WRITEPATH . 'data/test-inquiries.json';
        @unlink($this->file);
        // Each test starts with a fresh rate limit.
        Services::resetSingle('throttler');
        service('cache')->clean();
        Services::injectMock('inquiryStore', new InquiryStore($this->file));
    }

    protected function tearDown(): void
    {
        @unlink($this->file);
        parent::tearDown();
    }

    public function testHomePageShowsFormWithCsrfToken(): void
    {
        $result = $this->get('/');

        $result->assertOK();
        $result->assertSee('360 applications');
        $result->assertSee('Our products');
        $result->assertSee('Our apps');
        $result->assertDontSee('360 Applications');
        $result->assertSeeElement('input[name=' . csrf_token() . ']');
    }

    public function testValidInquiryIsSaved(): void
    {
        $result = $this->send([
            'name'     => '<b>Sam</b>',
            'email'    => 'SAM@example.com',
            'interest' => 'Web application',
            'phone'    => '+92 300 0000000',
            'message'  => 'We need a portal.',
        ]);

        $result->assertStatus(200);
        $saved = json_decode(file_get_contents($this->file), true);
        $this->assertSame('Sam', $saved[0]['name']);
        $this->assertSame('sam@example.com', $saved[0]['email']);
        $this->assertSame('Web application', $saved[0]['interest']);
        $this->assertSame('+92 300 0000000', $saved[0]['phone']);
    }

    public function testInvalidEmailIsRejected(): void
    {
        $this->send(['name' => 'Sam', 'email' => 'nope', 'interest' => 'Web application', 'message' => 'Hi'])->assertStatus(422);
        $this->assertFileDoesNotExist($this->file);
    }

    public function testHoneypotIsNotSaved(): void
    {
        $this->send(['website_url' => 'http://spam.test'])->assertStatus(200);
        $this->assertFileDoesNotExist($this->file);
    }

    public function testRepeatedAttemptsAreLimited(): void
    {
        for ($i = 0; $i < 5; $i++) {
            $this->send([])->assertStatus(422);
        }
        $this->send([])->assertStatus(429);
    }

    private function send(array $data)
    {
        return $this->withHeaders(['Accept' => 'application/json'])
            ->post('contact', $data + [csrf_token() => csrf_hash()]);
    }
}
