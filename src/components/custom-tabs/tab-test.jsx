import Tabs from './tabs.jsx';

export default function TabTest(){

    const tabs = [
        {
            label : "Tab 1",
            content: "This is Tab 1"
        },
        {
            label: "Tab 2",
            content: "This is Tab 2"
        },
        {
            label: "Tab 3",
            content: "Nothing"
        }
    ]

    function handleChange(getCurrentIndex){
        console.log(getCurrentIndex);
    }

    return <Tabs tabsContent = {tabs} onChange={handleChange}/>
}