import './TagButtonStyle.css';
export default function TagButton({title="Default Title", children}){
    return(
            <button className="tagButton">{title}{children}</button>
 
     
        
    )

}
