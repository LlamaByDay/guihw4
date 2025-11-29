// github.com/llamabyday

const requiredString = "Please enter a value";
const integerString = "Please enter an integer";
const rangeString = "Please enter a value between -99 and 99";
const equalString = "Please enter two different values";

$(document).ready(function() {
    jQuery.validator.addMethod("noLeadingZero", function(value, element) {
        //Regex making sure number doesn't lead with a zero, also happens to catch -0
        //Covering for notEqualTo not being able to tell 01 and 1 are the same number
        return this.optional(element) || /^(0|(-?[1-9][0-9]*))$/.test(value); 
    }, "Please remove leading zeroes");

    $("#rangeForm").validate({
        errorClass: "errorText",
        validClass: "valid",

        errorPlacement: function(error, element) {
            if (element.attr("id") == "horizontalMin" || element.attr("id") == "verticalMin") {
                error.appendTo( element.parent().prev() ); //Puts errors inside empty <p> before or after input range
            } else {
                error.appendTo( element.parent().next() );
            }
        },

        //Don't want error class to apply the same styling to both input box and error message
        highlight: function(element, errorClass, validClass) { 
            $(element).addClass("invalid").removeClass(validClass);
        },
        unhighlight: function(element, errorClass, validClass) {
            $(element).removeClass("invalid").addClass(validClass);
        },

        rules: {
            horizontalMin: {
                required: true,
                integer: true,
                range: [-99, 99],
                notEqualTo: "#horizontalMax",
                noLeadingZero: true
            },
            horizontalMax: {
                required: true,
                integer: true,
                range: [-99, 99],
                notEqualTo: "#horizontalMin",
                noLeadingZero: true
            },
            verticalMin: {
                required: true,
                integer: true,
                range: [-99, 99],
                notEqualTo: "#verticalMax",
                noLeadingZero: true
            },
            verticalMax: {
                required: true,
                integer: true,
                range: [-99, 99],
                notEqualTo: "#verticalMin",
                noLeadingZero: true
            }
        },
        messages: {
            horizontalMin: {
                required: requiredString,
                integer: integerString,
                range: rangeString,
                notEqualTo: equalString
            },
            horizontalMax: {
                required: requiredString,
                integer: integerString,
                range: rangeString,
                notEqualTo: equalString
            },
            verticalMin: {
                required: requiredString,
                integer: integerString,
                range: rangeString,
                notEqualTo: equalString
            },
            verticalMax: {
                required: requiredString,
                integer: integerString,
                range: rangeString,
                notEqualTo: equalString
            }
        }
    });
});