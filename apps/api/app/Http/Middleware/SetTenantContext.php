<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\App;
use Symfony\Component\HttpFoundation\Response;

class SetTenantContext
{
    public function handle(Request $request, Closure $next): Response
    {
        $tenantId = $request->header('X-Tenant-ID') ?? $request->user()?->tenant_id;

        if ($tenantId !== null) {
            App::instance('tenant_id', $tenantId);
        }

        return $next($request);
    }
}
