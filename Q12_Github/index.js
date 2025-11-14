function signup(userName)
{
    let users=["sahithi", "kiran" ,"harshitha"]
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