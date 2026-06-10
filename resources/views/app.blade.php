<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" @class(['dark' => ($appearance ?? 'system') == 'dark'])>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        {{-- Inline script to detect system dark mode preference and apply it immediately --}}
        <script>
            (function() {
                const appearance = '{{ $appearance ?? "system" }}';

                if (appearance === 'system') {
                    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

                    if (prefersDark) {
                        document.documentElement.classList.add('dark');
                    }
                }
            })();
        </script>

        {{-- Inline style to set the HTML background color based on our theme in app.css --}}
        <style>
            html {
                background-color: oklch(1 0 0);
            }

            html.dark {
                background-color: oklch(0.145 0 0);
            }
        </style>

        <link rel="icon" href="/favicon.ico" sizes="any">
        <link rel="icon" href="/favicon.svg" type="image/svg+xml">
        <link rel="apple-touch-icon" href="/apple-touch-icon.png">

        @fonts

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        <x-inertia::head>
            <title head-key="title">{{ config('app.name', 'Infinity Innovations') }}</title>
            <meta head-key="description" name="description" content="A.S. Rajah Infinity Innovations pioneers sustainable health solutions in Africa with a focus on menstrual hygiene and pain relief. Our flagship products include the Infinity Reusable Menstrual Pad made from plant-based fibres, and the No Pain Pal for pain relief in injections." />
            
            {{-- Open Graph / Facebook --}}
            <meta head-key="og:type" property="og:type" content="website" />
            <meta head-key="og:url" property="og:url" content="{{ url()->current() }}" />
            <meta head-key="og:title" property="og:title" content="{{ config('app.name', 'Infinity Innovations') }}" />
            <meta head-key="og:description" property="og:description" content="A.S. Rajah Infinity Innovations pioneers sustainable health solutions in Africa with a focus on menstrual hygiene and pain relief." />
            <meta head-key="og:image" property="og:image" content="{{ url('/images/og-image.jpg') }}" />

            {{-- Twitter --}}
            <meta head-key="twitter:card" property="twitter:card" content="summary_large_image" />
            <meta head-key="twitter:url" property="twitter:url" content="{{ url()->current() }}" />
            <meta head-key="twitter:title" property="twitter:title" content="{{ config('app.name', 'Infinity Innovations') }}" />
            <meta head-key="twitter:description" property="twitter:description" content="A.S. Rajah Infinity Innovations pioneers sustainable health solutions in Africa with a focus on menstrual hygiene and pain relief." />
            <meta head-key="twitter:image" property="twitter:image" content="{{ url('/images/og-image.jpg') }}" />

            {{-- Canonical URL --}}
            <link head-key="canonical" rel="canonical" href="{{ url()->current() }}" />
        </x-inertia::head>
    </head>
    <body class="font-sans antialiased">
        <x-inertia::app />
    </body>
</html>
