// You can read these props by listing their names person, size separated by the commas inside ({ and }) directly after function Avatar. This lets you use them inside the Avatar code, like you would with a variable.

// import getImageUrl from "./utils";

//props {name, size}
// props.name
// props.size
// ({name, size}) => props.name props.size

import { getImageUrl } from "./utils";

export default function Avatar({ person, size=100 }) {
  return (
    <img
      className="avatar" 
      //   src="https://i.imgur.com/1bX5QH6.jpg"
      src={getImageUrl(person)} // props.person
      // alt="Lin Lanying" 
      alt={person.name} 
      width={size} // props.size
      height={size} // props.size 
    />
  );
}

// width => 100 h => 100, size = 100 . w = 100 h = 100 

/*
Props let you think about parent and child components independently. For example, you can change the person or the size props inside Profile without having to think about how Avatar uses them. Similarly, you can change how the Avatar uses these props, without looking at the Profile.

You can think of props like “knobs” that you can adjust. They serve the same role as arguments serve for functions—in fact, props are the only argument to your component! React component functions accept a single argument, a props object:

*/