function signup(userName)
{
    let users=["sahithi", "kiran" ,"harshitha"];
    if(users.includes(userName))
    {
        return "User Already Registered, Please Login";
    }else{
        users.push(userName);
        return "Signup Successful, Please Login";
    }
}

console.log(signup("sahithi"))
console.log(signup("newUser"))



function login(userName, password) 
{
    let users=["sahithi", "kiran", "john"];
    let correctPassword="Emp@123";
    if(!users.includes(userName)) 
        {
        return "User Not Found, Please Signup";
        }
    if(password!==correctPassword) 
        {
        return "Wrong Password....";
    }
    return "Login Successful...";
}

console.log(login("kiran", "Emp@123"));
console.log(login("kiran", "wrong"));
console.log(login("unknown", "Emp@123"));