import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import "./contact.css";
const Contact = () => {
  const [search, setSearch] = useState("");
  const [data, setData] = useState([]);
  const getData = () => {
    const func = async () => {
      const url = process.env.REACT_APP_BASEURL;
      //   const url =
      //     "https://meka-react-tasks.netlify.app/resources/contactListData.json";
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Response status: ${response.status}`);
        }
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error(error.message);
      }
    };
    func();
  };
  useEffect(() => {
    const filterData = data?.filter(
      (i) =>
        i.first_name.toLowerCase().includes(search.toLowerCase()) ||
        i.last_name.toLowerCase().includes(search.toLowerCase()) ||
        i.mobile.includes(search)
    );

    const timer = setTimeout(() => {
      if (search === "") {
        getData();
      } else {
        setData(filterData);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [search, data]);
  useEffect(() => {
    getData();
  }, []);
  return (
    <div className="mainContainer">
      <div className="innerContainer">
        <h1>My Contacts</h1>
        <input
          className="input"
          name="search"
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="list">
          {data?.length > 0 ? (
            data?.map((item, index) => (
              <div className="contactList" key={index}>
                <img alt="img" src={item.avatar} className={"image"} />
                <div className="details">
                  <span className="name">{`${item.first_name} ${item.last_name}`}</span>
                  <span className="contact">{item.mobile}</span>
                </div>
              </div>
            ))
          ) : (
            <div className="noFound">
              <span>No contacts found</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
