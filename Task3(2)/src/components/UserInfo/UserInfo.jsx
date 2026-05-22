import React, { useState, useEffect } from 'react';

export const UserInfo = () => {
    const [users, setUsers] = useState([]);
    const [posts, setPosts] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);

            const [usersResponse, postsResponse] = await Promise.all([
                fetch('https://jsonplaceholder.typicode.com/users'),
                fetch('https://jsonplaceholder.typicode.com/posts')
            ]);

            if (!usersResponse.ok || !postsResponse.ok) {
                setError('Ошибка загрузки данных');
                setLoading(false);
                return;
            }

            const usersData = await usersResponse.json();
            const postsData = await postsResponse.json();

            setUsers(usersData);
            setPosts(postsData);
            setLoading(false);
        };

        fetchData();
    }, []);

    const handleUserClick = (user) => {
        setSelectedUser(user);
    };

    const getUserPosts = () => {
        if (!selectedUser) {
            return [];
        }
        return posts.filter(post => post.userId === selectedUser.id);
    };

    const UserItem = ({ user, isActive }) => (
        <div
            className={isActive ? "item active" : "item"}
            onClick={() => handleUserClick(user)}
            data-user-id={user.id}
        >
            <div className="name">{user.name}</div>
            <div className="email">{user.email}</div>
        </div>
    );

    const PostCard = ({ post, author }) => (
        <div className="card">
            <div className="cardheader">
                <div className="author">&ensp;{author?.name || 'Неизвестный автор'}</div>
            </div>
            <div className="cardbox">
                <div className="title">{post.title}</div>
                <div className="text">{post.body}</div>
            </div>
        </div>
    );

    if (loading) {
        return (
            <div className="container">
                <div className="layout">
                    <div className="list">
                        <h2>Пользователи</h2>
                        <div id="users">&ensp;Загрузка...</div>
                    </div>

                    <div className="posts">
                        <div className="header">
                            <h2>Посты пользователя</h2>
                            <p>Нажмите на пользователя, чтобы увидеть его посты</p>
                        </div>
                        <div id="posts" className="box">
                            <div className="empty">Загрузка...</div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container">
                <div className="layout">
                    <div className="list">
                        <h2>Пользователи</h2>
                        <div id="users">&ensp;Ошибка загрузки данных: {error}</div>
                    </div>

                    <div className="posts">
                        <div className="header">
                            <h2>Посты пользователя</h2>
                            <p>Нажмите на пользователя, чтобы увидеть его посты</p>
                        </div>
                        <div id="posts" className="box">
                            <div className="empty">Ошибка загрузки</div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    const userPosts = getUserPosts();
    const userPostsCount = userPosts.length;

    return (
        <div className="container">
            <div className="layout">
                <div className="list">
                    <h2>Пользователи</h2>
                    <div id="users">
                        {users.map(user => (
                            <UserItem
                                key={user.id}
                                user={user}
                                isActive={selectedUser?.id === user.id}
                            />
                        ))}
                    </div>
                </div>

                <div className="posts">
                    <div className="header">
                        <h2>
                            {selectedUser
                                ? `Посты пользователя: ${selectedUser.name}`
                                : 'Посты пользователя'}
                        </h2>
                        <p>
                            {selectedUser
                                ? `Всего постов: ${userPostsCount}`
                                : 'Нажмите на пользователя, чтобы увидеть его посты'}
                        </p>
                    </div>
                    <div id="posts" className="box">
                        {!selectedUser && (
                            <div className="empty">Выберите пользователя слева</div>
                        )}

                        {selectedUser && userPostsCount === 0 && (
                            <div className="empty">У этого пользователя пока нет постов</div>
                        )}

                        {selectedUser && userPosts.map(post => {
                            const author = users.find(user => user.id === post.userId);
                            return <PostCard key={post.id} post={post} author={author} />;
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserInfo;