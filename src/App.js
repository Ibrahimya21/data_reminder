import { Container } from "react-bootstrap";
import DatesCount from "./components/DatesCount";
import DatesList from "./components/DatesList";
import DatesAction from "./components/DatesAction";
import { person } from './data';
import { useEffect, useState } from "react";
function App() {
  const [personData, setPersonData] = useState(person)

  const onDelete = () => {
    setPersonData([])
  }

  const onViewData = () => {
    setPersonData(person)
  }
//استخدام يوزايفكت عند تحميل المكون لأول مرة:
  useEffect(() => {
    setPersonData([])
  }, [])

  return (
    <div className="font color-body">
      <Container className="py-5">
        <DatesCount person={personData} />
        <DatesList person={personData} />
        <DatesAction deleteData={onDelete} onViewData={onViewData}/>
      </Container>
    </div>
  );
}

export default App;
