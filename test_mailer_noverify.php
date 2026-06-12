<?php

require __DIR__.'/vendor/autoload.php';

use Symfony\Component\Mailer\Transport;
use Symfony\Component\Mailer\Mailer;
use Symfony\Component\Mime\Email;

try {
    $transport = Transport::fromDsn('smtp://info%40infinityinnovations.com.ng:infinityinnovations.com.ng@mail.infinityinnovations.com.ng:587?verify_peer=0');
    $mailer = new Mailer($transport);

    $email = (new Email())
        ->from('info@infinityinnovations.com.ng')
        ->to('abdulhalim7177@gmail.com')
        ->subject('Raw PHP Mailer Test (No Verify)')
        ->text('Testing Symfony mailer without peer verification!');

    $mailer->send($email);
    echo "SUCCESS\n";
} catch (\Exception $e) {
    echo "ERROR: " . $e->getMessage() . "\n";
}
