import TagButton from "./TagButton";    
export default function SideMenu(){
    const categories=[
        {id:1, title:"First Button", children: <div><span>😁</span></div>},
        {id:2, title:"Second Button", children: (<div>click me <span>👉</span></div>)},
        {id:3, title:"Third Button"},
    ];
    const categoryList=categories.map((category)=>{
        return <TagButton key={category.id} title={category.title}  >{category.children}</TagButton>
    });
    return(
        <div style={{width:"100%", padding:"10px", margin:"25px",border:"2px solid teal "}}>
            {categoryList}

        </div>
    );
}