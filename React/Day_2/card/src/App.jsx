import Card from "./Card";
import ActionButton from "./ActionButton";

function App() {
    return (
        <div className="p-5 space-y-5">

            <Card title="Student Details">
                <p>Name: Pradeep</p>
                <p>Course: MERN Stack</p>
            </Card>

            <Card title="Class Timing">
                <p>12 PM to 2 PM</p>
            </Card>

            <div className="flex gap-3">
                <ActionButton variant="primary">
                    Save
                </ActionButton>

                <ActionButton variant="danger">
                    Delete
                </ActionButton>
            </div>

        </div>
    );
}

export default App;