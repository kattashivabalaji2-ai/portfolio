$(document).ready(function () {
    // Smooth Fade In
    $("body").css("display", "none");
    $("body").fadeIn(1000);

    // Hover grow effect on resume cards
    $(".resume-card").hover(
        function() {
            $(this).css("transform", "scale(1.03)");
        },
        function() {
            $(this).css("transform", "scale(1)");
        }
    );
});
