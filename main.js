const users = [
    { id: 1, name: "user1", age: 25, isOnline: true },
    { id: 2, name: "user2", age: 30, isOnline: false },
    { id: 3, name: "user3", age: 22, isOnline: true },
    { id: 4, name: "user4", age: 27, isOnline: false },
];

const onlineUsers = users.filter(user => user.isOnline)
console.log(onlineUsers);


const usersStatus = users.map((el) => ({
    ...el,
    status: el.isOnline ? "Active" : "Offline"
}))
console.log(usersStatus);


const thirdUser = users.find(el => el.id === 3)
console.log(thirdUser.name);



const sumAges = users.reduce((acc, el) => acc + el.age, 0)
const ages = sumAges / users.length
console.log('Средний возраст всех пользователей : ' + ages);


const roles = { admin: "Alice", user: "Bob", guest: "Charlie" };
const keyObjects = obj => {
    const result = {};
    Object.entries(obj).forEach(([key, value]) => {
        result[value] = key;
    })
    return result;
}
console.log(keyObjects(roles));