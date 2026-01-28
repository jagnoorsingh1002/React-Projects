import {menus} from './data';
import MenuList  from './menu-list';



export default function TreeView({menu = []}){
    return (
        <div className="tree-view-container">
            <MenuList list = {menus} />
        </div>
    );
}