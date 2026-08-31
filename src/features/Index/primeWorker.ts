self.onmessage = (event: MessageEvent<number>) => {
    const limit = Math.max(0, Math.floor(event.data));
    const composite = new Uint8Array(limit + 1);

    for (let number = 2; number * number <= limit; number++) {
        if (composite[number] === 1) {
            continue;
        }

        for (let multiple = number * number; multiple <= limit; multiple += number) {
            composite[multiple] = 1;
        }
    }

    const primeFlags = new Uint8Array(limit + 1);
    for (let number = 2; number <= limit; number++) {
        if (composite[number] === 0) {
            primeFlags[number] = 1;
        }
    }

    self.postMessage(primeFlags);
};
