let a = Math.floor(Math.random() * 100);
let res1 = 0;
let res2 = 0;

if (a > 10) {
    res1 = a;
}
else {
    res1 = a * 2;
}

switch (true) {
    case (res1 > 5):
        console.log((2 * a) + 1);
        break;
    default:
        if (a < 3) {
            res2 = 1;
        }
        else {
            res2 = 2 * (a - 2);
        }
        if (res2 > 4) {
            console.log(5);
        }
        else {
            if (a % 2 == 0){
                console.log(6);
            }
            else {
                console.log(7);
            }
        }
        break;
}

/*
// Второй вариант с if...else
let a = Math.floor(Math.random() * 100);
let res1 = 0;
let res2 = 0;

if (a > 10) {
    res1 = a;
}
else {
    res1 = a * 2;
}

if (res1 > 5) {
    console.log((2 * a) + 1);
}
else {
    if (a < 3) {
        res2 = 1;
    }
    else {
        res2 = 2 * (a - 2);
    }
    if (res2 > 4) {
        console.log(5);
    }
    else {
        if(a % 2 == 0) {
            console.log(6);
        }
        else{
            console.log(7);
        }    
    }
}*/