function once(fn) {
    let called = false;

    return function () {
        if (!called) {
            called = true;
            return fn();
        }
    };
}

const greet = once(() => {
    console.log("Hello Rahul");
});

greet();
greet();
greet();