<?php

namespace App\Libraries;

use RuntimeException;

/**
 * Keeps contact form submissions in a JSON file outside the web root.
 */
class InquiryStore
{
    private const LIMIT = 5000;

    public function __construct(private readonly string $file = WRITEPATH . 'data/inquiries.json')
    {
    }

    /**
     * Appends one inquiry. Returns false when the file already holds the maximum.
     *
     * @throws RuntimeException when the file cannot be written
     */
    public function add(array $inquiry): bool
    {
        $dir = dirname($this->file);
        if (! is_dir($dir) && ! mkdir($dir, 0700, true) && ! is_dir($dir)) {
            throw new RuntimeException('Cannot create ' . $dir);
        }

        $handle = fopen($this->file, 'c+b');
        if ($handle === false) {
            throw new RuntimeException('Cannot open ' . $this->file);
        }

        try {
            if (! flock($handle, LOCK_EX)) {
                throw new RuntimeException('Cannot lock ' . $this->file);
            }

            // Readable by the web server's account only (no effect on Windows).
            @chmod($this->file, 0600);

            $raw  = stream_get_contents($handle);
            $list = json_decode($raw === false || $raw === '' ? '[]' : $raw, true);
            // Never overwrite a file that cannot be read back.
            if (! is_array($list)) {
                throw new RuntimeException('Invalid JSON in ' . $this->file);
            }
            if (count($list) >= self::LIMIT) {
                return false;
            }

            $list[] = $inquiry;
            $json   = json_encode($list, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);

            rewind($handle);
            ftruncate($handle, 0);
            fwrite($handle, $json . "\n");
            fflush($handle);

            return true;
        } finally {
            flock($handle, LOCK_UN);
            fclose($handle);
        }
    }
}
