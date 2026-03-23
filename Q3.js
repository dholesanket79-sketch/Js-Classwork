const checkExam = (marks) => {
    return new Promise((resolve, reject) => {
        if (marks >= 30) {
            resolve("Student Passed");
        } else {
            reject("Student Failed");
        }
    });
};
checkExam(99.9)
    .then((message) => console.log("Success:", message))
    .catch((error) => console.log("Error:", error));