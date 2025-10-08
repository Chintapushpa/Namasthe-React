// const heading=React.createElement("h1" ,{id:"heading"} ,"This is pushpa");
// const root=ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);

const heading= React.createElement("div",{id:"parent"},React.createElement("div",{id:"child"},React.createElement("h1",{},"IAM BIG H1")));
const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);