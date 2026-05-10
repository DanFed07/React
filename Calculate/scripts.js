$(document).ready(() => {
    let input = $('#display');

    //Блокировка букв при вводе
    $('#display').on('keypress', function (event) {
        let k = event.key;
        let allowed = '0123456789.,+-*/%';

        if (!allowed.includes(k)) {
            event.preventDefault();
        }
    })

    //Блокировка букв при вставке
    $('#display').on('input', function () {
        let valu = $(this).val();
        let allowed = '0123456789.,+-*/%';
        let nval = '';

        for (let i = 0; i < valu.length; i++) {
            if (allowed.includes(valu[i])) {
                nval += valu[i];
            }
        }

        if (valu !== nval) {
            $(this).val(nval);
        }
    })

    //Нажатие цифр и запятой
    $('.block_two').on('click', function () {
        let valu = $(this).text();
        let currval = input.val();

        if (valu === ',') {
            let lastnum = '';
            let op = '+-*/%';

            for (let i = currval.length - 1; i >= 0; i--) {
                if (op.includes(currval[i])) {
                    break; 
                }
                lastnum = currval[i] + lastnum; 
            }

            if (lastnum === '') {
                lastnum = currval;
            }

            if (lastnum.includes(',')) {
                return;
            }

            if (currval === '' || currval === '0' || currval === 'Ошибка' || currval === 'Делить на 0 нельзя') {
                input.val('0,');
                return;
            }

            input.val(currval + ',');
            return;
        }

        if (currval === '0' || currval === '' || currval === 'Ошибка' || currval === 'Делить на 0 нельзя') {
            input.val(valu);
        }
        else {
            input.val(currval + valu);
        }
    })

    //Нажатие "Сброс"
    $('#clear').on('click', function () {
        input.val('');
    })

    //Удаление последнего символа
    $('#delete').on('click', function () {
        let currval = input.val();

        if (currval === 'Ошибка' || currval === 'Делить на 0 нельзя') {
            input.val('');
            return;
        }

        let newval = currval.slice(0, -1);
        input.val(newval);
    })

    //Обработка операторов
    $('.block_one, .block_three, .block_e').on('click', function () {
        let op = $(this).text();
        let currval = input.val();

        if (op === 'DEL') return;

        if (op === '=') {
            calculate();
            return;
        }

        if (currval === 'Ошибка' || currval === 'Делить на 0 нельзя') {
            return;
        }

        if (currval === '') {
            return;
        }

        input.val(currval + op);
    })

    // Функция добавления в историю (вынесена отдельно)
    function addhis(e, res) {
        let h = e + ' = ' + res;
        $('#listhis').append('<li>' + h + '</li>');

        if ($('#listhis li').length > 50) {
            $('#listhis li').first().remove();
        }
    }

    // Очистка истории
    $('#clearhis').on('click', function () {
        $('#listhis').empty();
    });

    // Функция вычисления
    function calculate() {
        try {
            let e = input.val();
            let o = e; 

            if (e === '' || e === 'Ошибка' || e === 'Делить на 0 нельзя') {
                return;
            }

            let c = e
                .replace(/,/g, '.')
                .replace(/×/g, '*')
                .replace(/÷/g, '/');

            c = c.replace(/(\d+(?:\.\d+)?)%/g, function (match, num) {
                return parseFloat(num) / 100;
            });

            let result = eval(c);

            if (!isFinite(result)) {
                input.val('Делить на 0 нельзя');
                return;
            }

            let res = Math.round(result * 10000000000) / 10000000000;

            let fr = res.toString().replace('.', ',');

            addhis(o, fr);

            input.val(fr);

        } catch (error) {
            input.val('Ошибка');
        }
    }
})