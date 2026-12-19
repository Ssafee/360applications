<?php

namespace App\Controllers;

class Home extends BaseController
{
    public function index(): string
    {
        $showcase = config('Showcase');

        return view('home', [
            'products'  => $showcase->products,
            'projects'  => $showcase->projects,
            'apps'      => $showcase->apps,
            'interests' => Contact::INTERESTS,
        ], ['saveData' => true]);
    }
}
