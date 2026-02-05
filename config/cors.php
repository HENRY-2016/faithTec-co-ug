<?php

return [
    'paths' => ['api/*', 'sanctum/csrf-cookie', 'lms/*'],
    'allowed_methods' => ['*'],
    'allowed_origins' => ["http://localhost:3000","http://localhost:3001","https://web.faithtech.co.ug","https://www.faithtech.co.ug"],
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['*'],
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => false,
];
