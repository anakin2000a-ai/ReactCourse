import './TagButtonStyle.css';
export default function TagButton({title, children}){
    if(title==null || title==""){
        return null;
    }
    return(
            <button className="tagButton">{title}{children}</button>
 
     
        
    )

}
