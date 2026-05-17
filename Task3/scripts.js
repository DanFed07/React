$(document).ready(function () {
    /*
    const urlusers = "https://jsonplaceholder.typicode.com/users";
    const urlusers = "https://jsonplaceholder.typicode.com/posts";
    */
   
    const urlusers = "users.json";
    const urlusers = "posts.json";

    let users = [];
    let posts = [];

    $.when(
        $.getJSON(urlusers),
        $.getJSON(urlposts)
    ).done(function (usersData, postsData) {
        users = usersData[0];
        posts = postsData[0];

        Listuser();
    }).fail(function () {
        $('#users').html('<div class="empty">Ошибка загрузки данных</div>');
        $('#posts').html('<div class="empty">Не удалось загрузить посты</div>');
    });

    function Listuser() {
        let html = '';
        $.each(users, function (index, user) {
            html += `
                <div class="item" data-user-id="${user.id}">
                    <div class="name">${user.name}</div>
                    <div class="email">${user.email}</div>
                </div>
            `;
        });
        $('#users').html(html);
    }

    function Posts(userid) {
        const user = users.find(u => u.id === userid);
        if (!user) {
            return;
        }

        $('.header h2').text(`Посты пользователя: ${user.name}`);

        const userposts = posts.filter(post => post.userId === userid);
        $('.header p').text(`Всего постов: ${userposts.length}`);

        if (userposts.length === 0) {
            $('#posts').html('<div class="empty">У этого пользователя пока нет постов</div>');
            return;
        }

        let html = '';
        $.each(userposts, function (index, post) {
            html += `
                <div class="card">
                    <div class="cardheader">
                        <div class="author">&ensp;${user.name}</div>
                    </div>
                    <div class="cardbox">
                        <div class="title">${post.title}</div>
                        <div class="text">${post.body}</div>
                    </div>
                </div>
            `;
        });
        $('#posts').html(html);
    }

    $(document).on('click', '.item', function () {
        const userId = $(this).data('user-id');
        Posts(userId);
        $('.item').removeClass('active');
        $(this).addClass('active');
    });
});