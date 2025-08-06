function sum_to_n_a(n: number): number {
    let sum = 0;
    if (n < 0) {
        return 0;
    }
    for (let index = 0; index < n; index++) {
        sum += index;
    }

    return sum;
}

function sum_to_n_b(n: number): number {
	if (n < 0) {
        return 0;
    } else {
        return n + sum_to_n_b(n - 1);
    }
}

function sum_to_n_c(n: number): number {
	if (n < 0) {
        return 0;
    } else {
        return n * (n + 1) / 2;
    }
}