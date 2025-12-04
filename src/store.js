export const initialStore=()=>{
  return{
    favoriteList : [],
    characterList : [],
    planetList: [],
    vehicleList:[]

  }
}

//actions:

export default function storeReducer(store, action = {}) {
  switch(action.type){
    case 'add_task':

      const { id,  color } = action.payload

      return {
        ...store,
        todos: store.todos.map((todo) => (todo.id === id ? { ...todo, background: color } : todo))
      };
      
      case 'add_favorite':
        return {...store, favoriteList: [...store.favoriteList, action.payload.name] }
      
      case 'remove_favorite':
        const favoriteList = store.favoriteList.filter(item => item !== action.payload.name)
          return {...store, favoriteList }

      case 'update_character_list':
        return { ...store, characterList: action.payload };
    

      case 'update_planet_list':
        return {...store, planetList: action.payload || []};

      case 'update_vehicle_list' :
        return {...store, vehicleList: action.payload  }

    default:
      throw Error('Unknown action.');
  }    
}
