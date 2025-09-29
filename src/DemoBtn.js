import React from "react";

function DemoBtn(props) {
  return (
    <div>
      <button style={{ color: "white", backgroundColor: props.btnColor }}>
        {props.btnName}
      </button>
    </div>
  );
}

export default DemoBtn;


{/* <h1>Good Morning</h1>

<DemoBtn btnName="Music" btnColor="red" />
<DemoBtn btnName="Songs" btnColor="green" />
<DemoBtn btnName="Books" btnColor="blue" />
<DemoBtn btnName="Cars" btnColor="vilot" />
<DemoBtn btnName="Bikes" btnColor="black" /> */}
