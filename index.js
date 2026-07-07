    let userdata = []
    
    function addData(){
        let value = document.getElementById("username").value;
        userdata.push(value);
        document.getElementById("content").innerText = userdata.join()
        
}