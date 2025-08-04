// Script pour la page de réservation
$(document).ready(function(){
    $('#reservation-form').on('submit', function(e){
        e.preventDefault();
        var name = $('#name').val();
        var email = $('#email').val();
        // Simule l'envoi d'email (à remplacer par mailto ou service externe)
        alert('Merci ' + name + '! Votre demande de réservation a été envoyée.');
        $(this)[0].reset();
    });
});
