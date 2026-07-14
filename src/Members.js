function Members({ allMembers }) {
  return (
    <div>
      <h1 className="Texts">Members</h1>

      <ul>
        {allMembers.map((member, index) => (
          <li key={index}>{member}</li>
        ))}
      </ul>
    </div>
  );
}

export default Members;
