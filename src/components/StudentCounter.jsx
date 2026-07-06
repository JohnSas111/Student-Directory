function StudentCounter({ count }) {
  return (
    <div className="counter">
      Total Registered Students: <strong>{count}</strong>
    </div>
  );
}

export default StudentCounter;