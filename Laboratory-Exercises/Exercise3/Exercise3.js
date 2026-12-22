
$(document).ready(function () {

    // 1. FILMOVI I ZANROVI

    var movies = [
        { label: "Кум", category: "Drama" },
        { label: "Форест Гамп", category: "Drama" },
        { label: "Добрият Вил Хантинг", category: "Drama" },
        { label: "Бегство од Шошенк", category: "Drama" },

        { label: "Матрикс", category: "Science Fiction" },
        { label: "Почеток", category: "Science Fiction" },
        { label: "Интерстелар", category: "Science Fiction" },

        { label: "Маска", category: "Comedy" },
        { label: "Сам дома", category: "Comedy" },
        { label: "Ден на мрмотот", category: "Comedy" }
    ];


    // 2. PRIKAZUVANJE NA FILMOVITE

    for (var i = 0; i < movies.length; i++) {

        var li = $("<li></li>");

        li.text(movies[i].label);
        li.attr("data-category", movies[i].category);

        $("#availableMovies").append(li);
    }


    // 3. SELEKTIRANJE FILMOVI

    $("#availableMovies").on("click", "li", function () {

        $(this).toggleClass("selected");

    });

    $("#basket").on("click", "li", function () {

        $(this).toggleClass("selected");

    });


    // 4. AUTOCOMPLETE SO KATEGORII

    $("#search").autocomplete({

        source: movies,

        select: function (event, ui) {

            $("#availableMovies li").removeClass("highlight");

            $("#availableMovies li").each(function () {

                if ($(this).text() === ui.item.label) {
                    $(this).addClass("highlight");
                }

            });

        }

    });


    // 5. DODAVANJE FILMOVI VO KOSNICKA

    $("#add").click(function () {

        var selected = $("#availableMovies li.selected");

        if (selected.length === 0) {
            return;
        }

        if ($("#basket li").length + selected.length > 5) {
            $("#dialogMessage").text(
                "Во кошничката може да има најмногу 5 филмови!"
            );

            $("#dialog").dialog("open");
            return;
        }

        selected.each(function () {

            $(this).removeClass("selected highlight");
            $(this).appendTo("#basket");

        });

        updateBasket();
        updateProgress();

    });


    // 6. VRakanje FILMOVI OD KOSNICKA

    $("#remove").click(function () {

        var selected = $("#basket li.selected");

        selected.each(function () {

            $(this).removeClass("selected");
            $(this).appendTo("#availableMovies");

        });

        updateBasket();
        updateProgress();

    });


    // 7. AZURIRANJE NA KOSNICKATA

    function updateBasket() {

        var count = $("#basket li").length;

        $("#basketTitle").text(
            "Мојата кошничка (" + count + "/5)"
        );

    }


    // 8. PROGRESSBAR

    $("#progressbar").progressbar({
        value: 0
    });

    function updateProgress() {

        var progress = 0;

        if ($("#name").val().trim() !== "") {
            progress += 25;
        }

        if ($("#email").val().trim() !== "") {
            progress += 25;
        }

        if ($("#username").val().trim() !== "") {
            progress += 25;
        }

        if ($("#basket li").length > 0) {
            progress += 25;
        }

        $("#progressbar").progressbar("value", progress);

        $("#percent").text(progress + "%");

        if (progress === 100) {
            $("#progressbar").addClass("complete");
        } else {
            $("#progressbar").removeClass("complete");
        }

    }


    // 9. PROMENA VO POLINJATA

    $("#name, #email, #username").on("input", function () {

        $(this).removeClass("error");

        updateProgress();

    });


    // 10. DIALOG

    $("#dialog").dialog({

        autoOpen: false,
        modal: true,
        buttons: {
            "Во ред": function () {
                $(this).dialog("close");
            }
        }

    });


    // 11. KOPCE KUPI FILMOVI

    $("#buy").click(function () {

        var valid = true;

        var name = $("#name").val().trim();
        var email = $("#email").val().trim();
        var username = $("#username").val().trim();

        // Proverka na ime
        if (name === "") {
            $("#name").addClass("error");
            valid = false;
        }

        // Proverka na email
        if (email === "") {
            $("#email").addClass("error");
            valid = false;
        }

        // Proverka na korisnicko ime
        if (username === "") {
            $("#username").addClass("error");
            valid = false;
        }

        // Proverka na kosnicka
        if ($("#basket li").length === 0) {

            $("#basket").addClass("error");
            valid = false;

        } else {

            $("#basket").removeClass("error");

        }

        if (!valid) {

            $("#dialogMessage").text(
                "Ве молиме пополнете ги задолжителните полиња и изберете барем еден филм."
            );

            $("#dialog").dialog("open");

            return;

        }

        $("#dialogMessage").text(
            "Успешно купивте " + $("#basket li").length + " филм(ови)! Ви благодариме."
        );

        $("#dialog").dialog("open");

    });


    // 12. POCETNO AZURIRANJE

    updateBasket();
    updateProgress();

});
