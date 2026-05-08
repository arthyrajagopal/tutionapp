<?php
// config/services.php — add this to your existing services.php

return [

    // ... other services ...

    'anthropic' => [
        'key' => env('ANTHROPIC_API_KEY'),
    ],

];
