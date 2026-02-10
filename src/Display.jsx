import styls from './Display.module.css';
function Display({text}){
return (<input className={styls.input}type="text" value={text} readOnly></input>);
}
export default Display;