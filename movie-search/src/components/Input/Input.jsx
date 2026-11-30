import "./Input.css";

function Input({ icon, ...props }) {
  return (
    <div className="input-wrapper">
      {icon && <img src={icon} alt="" className="icon-search" />}
      <input className="input" {...props} />
    </div>
  );
}

export default Input;
