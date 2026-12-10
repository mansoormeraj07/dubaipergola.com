<?php
// Copy to /home/<cpanel-user>/dubaipergola-private/enquiry-config.php (OUTSIDE public_html) and chmod 600.
// Never commit the real file.
return [
    'to'          => 'info@ecopergola.ae',
    'cc'          => 'info@ecosmartline.com',
    'from'        => 'website@dubaipergola.com',   // create this mailbox or forwarder in cPanel, or use an existing domain address
    'from_name'   => 'Dubai Pergola website',
    'max_per_hour'=> 5,
];
