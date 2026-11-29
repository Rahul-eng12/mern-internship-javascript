const book = {
    title: "JavaScript",
    author: "John",
    year: 2024,

    summary() {
        return this.title + " by " + this.author;
    }
};

console.log(book.summary());