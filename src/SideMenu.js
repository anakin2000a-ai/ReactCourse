import TagButton from "./TagButton";    
export default function SideMenu(){
    return(
        <div style={{width:"100%", padding:"10px", margin:"25px",border:"2px solid teal "}}>
            <TagButton title="First Button" >
                <div>
                    <span>😁</span>
                </div>
            </TagButton>
            <TagButton title="Second Button" >
                <div>
                    click me <span>👉</span>
                </div>
            </TagButton>
            <TagButton title="Third Button" />
            <TagButton title="Fourth Button" />
            <TagButton   />
        </div>
    );
}