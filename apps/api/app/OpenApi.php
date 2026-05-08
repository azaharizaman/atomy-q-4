<?php

namespace App;

use OpenApi\Attributes as OA;

#[OA\Info(
    version: '1.0.0',
    title: 'AtomyQ API',
    description: 'OpenAPI contract used by Orval to generate shared frontend types and React Query clients.'
)]
#[OA\Server(url: 'http://localhost:8000/api', description: 'Local API server')]
final class OpenApi {}
