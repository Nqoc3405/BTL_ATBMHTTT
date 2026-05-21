import { useEffect, useState } from "react";
import CryptoJS from "crypto-js";
import forge from "node-forge";
import "./App.css";

function App() {

const [text,setText]=useState("");
const [cipher,setCipher]=useState("");
const [result,setResult]=useState("");

const [key,setKey]=useState("123");
const [algorithm,setAlgorithm]=useState("AES");

const [publicKey,setPublicKey]=useState("");
const [privateKey,setPrivateKey]=useState("");

useEffect(() => {
setCipher("");
setResult("");

if (algorithm !== "RSA") {
setPublicKey("");
setPrivateKey("");
}
}, [algorithm]);

function generateRSA(){

const pair=
forge.pki.rsa.generateKeyPair({
bits:2048
});

setPublicKey(
forge.pki.publicKeyToPem(
pair.publicKey
)
);

setPrivateKey(
forge.pki.privateKeyToPem(
pair.privateKey
)
);

return pair;

}

function encrypt(){

if(algorithm==="AES"){

setCipher(
CryptoJS.AES
.encrypt(
text,
key
)
.toString()
);

}

else if(algorithm==="DES"){

setCipher(
CryptoJS.DES
.encrypt(
text,
key
)
.toString()
);

}

else if(algorithm==="RSA"){

let pair;

if(!publicKey || !privateKey){

pair=
generateRSA();

}else{

pair={

publicKey:
forge
.pki
.publicKeyFromPem(
publicKey
)

};

}

const encrypted=
pair
.publicKey
.encrypt(
text,
"RSA-OAEP"
);

setCipher(
forge.util.encode64(
encrypted
)
);

}

}

function decrypt(){

try{

if(algorithm==="AES"){

const bytes=
CryptoJS
.AES
.decrypt(
cipher,
key
);

setResult(
bytes.toString(
CryptoJS.enc.Utf8
)
);

}

else if(algorithm==="DES"){

const bytes=
CryptoJS
.DES
.decrypt(
cipher,
key
);

setResult(
bytes.toString(
CryptoJS.enc.Utf8
)
);

}

else if(
algorithm==="RSA"
&&
privateKey
){

const keyObj=
forge
.pki
.privateKeyFromPem(
privateKey
);

const decrypted=
keyObj.decrypt(
forge.util.decode64(cipher),
"RSA-OAEP"
);

setResult(
decrypted
);

}

}

catch{

alert(
"Giải mã thất bại"
);

}

}

return(

<div className="container">

<h1>
So sánh AES – DES – RSA
</h1>

<select
value={algorithm}
onChange={
e=>
setAlgorithm(
e.target.value
)
}
>

<option>AES</option>
<option>DES</option>
<option>RSA</option>

</select>

{
algorithm!=="RSA" &&

<input
value={key}
onChange={
e=>
setKey(
e.target.value
)
}
placeholder="Nhập khóa"
/>

}

<textarea
value={text}
onChange={
e=>
setText(
e.target.value
)
}
placeholder="Nhập dữ liệu"
/>

<button onClick={encrypt}>
Mã hóa
</button>

<button onClick={decrypt}>
Giải mã
</button>

<h3>Dữ liệu mã hóa</h3>

<textarea
value={cipher}
readOnly
/>

<h3>Kết quả giải mã</h3>

<textarea
value={result}
readOnly
/>

{
algorithm==="RSA"
&&
publicKey
&&
privateKey
&&
<>

<h3>Public Key</h3>

<textarea
value={publicKey}
readOnly
/>

<h3>Private Key</h3>

<textarea
value={privateKey}
readOnly
/>

</>
}

</div>

);

}

export default App;