import './css/styles.css';
import FullList from './model/FullList';
import ListItem from './model/ListItem';
import ListTemplate from './templates/ListTemplate';

const initApp = (): void => {
  const fullList = FullList.instance;
  const template = ListTemplate.instance;

  // Add listener to new entry form submit
  const itemEntryForm = document.getElementById("itemEntryForm") as HTMLFormElement;
/*
  
    const input = document.getElementById("newItem") as HTMLInputElement;
  clearField.onclick = (): void => {
  input.value = '';   
    }
  console.log(clearField.onclick);
  */  

  const clearField = document.getElementById("addITem") as HTMLButtonElement;
  

// Get the new item value
    const input = document.getElementById("newItem") as HTMLInputElement;
    console.log(input.value);

    
  clearField.addEventListener('click', (): void => {
    input.value = '';
  });

  itemEntryForm.addEventListener("submit", (event: SubmitEvent): void => {
    event.preventDefault();

    
    const newEntryText: string = input.value.trim();
    if (!newEntryText.length) return;
     
    
    input.value = '';
    


    // calculate item ID
    const itemId: number = fullList.list.length
      ? parseInt(fullList.list[fullList.list.length - 1].id) + 1
      : 1;

    // create new item
    const newItem = new ListItem(itemId.toString(), newEntryText)
    // Add new item to full list
    fullList.addItem(newItem);
    // Re-render list with new item included
    template.render(fullList);
  });

  // Add listener to "Clear" button
  const clearItems = document.getElementById("clearItemsButton") as HTMLButtonElement;

  clearItems.addEventListener('click', (): void => {
    fullList.clearList();
    template.clear();
  })

  // load initial data
  fullList.load();
  // initial render of template
  template.render(fullList);
}

document.addEventListener("DOMContentLoaded", initApp) ;