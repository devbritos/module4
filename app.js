class Conexion{
    constructor(url){
    this.url = url;
    }

        request(endpoint, callback) {
            const xhr = new XMLHttpRequest();

            xhr.open("GET", this.url + endpoint);

            xhr.onload = () => {
                if (xhr.status === 200) {
                    callback(JSON.parse(xhr.responseText));
                }
            };

            xhr.send();
        }

        listNames() {
            this.request("/users", (data) => {
                for (const user of data) {
                    console.log(user.name);
                }
            });
        }
    getCharacter(id){
        this.request("/users/" + id, (data) => {
            console.log(data.name + data.email);

        });
    }

    showEmail( ){
        const name = window.prompt("Type a name to find").trim()
        this.request("/users?name="+ name,(data) =>{
            if(data.length === 0){
                console.log("user not found");
            }else{
                console.log(data[0].name + data[0].email);
            }
        })
    }
    
    showAddress(){
        const name = window.prompt("Type a name to find:").trim()
        this.request("/users?name="+ name,(data) =>{
            if(data.length === 0){
                console.log("user not found");
            }else{
                console.log(data[0].name+ data[0].address.street);
            }
        })
    }

    showAdvancedInfo(){
        const name = window.prompt("Type a name to find:").trim()
        this.request("/users?name="+ name,(data) =>{
            if(data.length === 0){
                console.log("user not found");
            }else{
                console.log(data[0].phone +data[0].website+ data[0].company.name);
            }
        })
    }

    listcompany(){
        this.request("/users", (data) =>{
            for(let i=0;i <data.length;i++){
                console.log(data[i].company.name);
                console.log(data[i].company.catchPhrase);                
            }
        })
    }

    listNames_sorted(){
        this.request("/users",(data) =>{
            data.sort((a, b) => a.name.localeCompare(b.name))
            for(const user of data){
                console.log(user.name);
            }
        } )
    }
}


const api = new Conexion("https://jsonplaceholder.typicode.com")

document.getElementById("btn_all_n").addEventListener("click", () =>{
    api.listNames();
})

document.getElementById("btn_user_n_e").addEventListener("click", () =>{
    api.showEmail();
})

document.getElementById("btn_user_a").addEventListener("click", () =>{
    api.showAddress();
})

document.getElementById("btn_u_advanced").addEventListener("click", () =>{
    api.showAdvancedInfo();
})

document.getElementById("btn_companies").addEventListener("click", () =>{
    api.listcompany();
})

document.getElementById("btn_u_name_sort").addEventListener("click", () =>{
    api.listNames_sorted();
})