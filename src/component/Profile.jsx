// import { Fragment } from "react";
import Avatar from "./Avatar";

export default function Profile() {
  return (
    <div>
        <Avatar 
            person = {{name: "Lin Lanying", imageId: '1bX5QH6'}}
            size={100}
        /> 
        <Avatar 
            person = {{name: 'Katsuko Saruhashi', 
          imageId: 'YfeOqp2'}}
            size={80}
        /> 
        <Avatar 
            person = {{name: 'Aklilu Lemma', 
          imageId: 'OKS67lh'}}
            size={60}
        /> 
    </div>
    
  );
}

// <div></div>
// <></>
