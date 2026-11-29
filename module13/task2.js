class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
    }
}

function validateEmail(email) {
    if (!email.includes("@")) {
        throw new ValidationError("Invalid Email");
    }
    return "Valid Email";
}

try {
    console.log(validateEmail("rahul@gmail.com"));
    console.log(validateEmail("rahulgmail.com"));
} catch (error) {
    console.log(error.name + ": " + error.message);
}