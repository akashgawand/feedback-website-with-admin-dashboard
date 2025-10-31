
DROP TABLE IF EXISTS feedback;
DROP TABLE IF EXISTS users;
create table users (
    id serial primary key,
    username varchar(50) unique not null,
    email varchar(255) unique not null,
    password varchar(255) not null,
    role varchar(20) not null default 'user',
    created_at timestamp default current_timestamp
);

create table feedback (
    id serial primary key,
    user_id integer references users(id),
    content text not null,
    created_at timestamp default current_timestamp,
    updated_at timestamp default current_timestamp
);