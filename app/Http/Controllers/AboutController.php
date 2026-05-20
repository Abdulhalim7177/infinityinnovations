<?php

namespace App\Http\Controllers;

use App\Models\Partner;
use App\Models\TeamMember;
use Inertia\Inertia;
use Inertia\Response;

class AboutController extends Controller
{
    /**
     * Display the about page
     */
    public function index(): Response
    {
        return Inertia::render('about/index', [
            'teamMembers' => TeamMember::visible()->get(),
            'partners' => Partner::visible()->partners()->get(),
            'certifications' => Partner::visible()->certifications()->get(),
        ]);
    }
}
