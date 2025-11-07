"use client"

import { use } from "react";

const EditData = (props:any) => {

    const param:{id:string} = use(props.params);
    console.log(param.id);

    return(
        <>
        <h1>Edit data</h1>
        </>
    );
};
export default EditData;