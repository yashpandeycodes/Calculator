import styless from './Buttons.module.css';
function Buttons({value,handleclick}){
    return (
         <button key={value} className={styless.buttons} id={value} onClick={handleclick}>{value}</button>
    );
}
export default Buttons;