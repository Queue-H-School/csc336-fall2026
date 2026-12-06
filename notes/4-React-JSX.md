# React

`/client` $\rightarrow$ vite (frontend)
*copy compiled frontend JSX into /server/public*

`/server` $\rightarrow$ express (backend)
*serves the compiled JSX to the browser*

## JSX

Insert JS variables directly in html
```jsx
import testImage from "path"

<img src={testImage} classname = "image">
```


```jsx
<button 
	className = "counter"
	onClick={() => setCount((count) => count++)}>
	
	Count = {count}
</button>
```
## useState

## useEffect
## Components
