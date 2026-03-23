class AgeError extends Error {
    constructor(message) {
        super(message);
        this.name = "AgeError";
    }
}

const checkAge = (age) => {
    if (age < 18) throw new AgeError("You must be 18 Above");
};