// src/hoc/withLoadingAndError.js
import React, { useEffect, useState } from "react";

const withLoadingAndError = (WrappedComponent, fetchData) => {
  return function WithLoadingAndErrorWrapper(props) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
      const getData = async () => {
        try {
          setLoading(true);
          const response = await fetchData();
          setData(response);
        } catch (err) {
          setError(err.message || "Something went wrong!");
        } finally {
          setLoading(false);
        }
      };

      getData();
    }, []);

    if (loading) {
      return (
        <div className="flex items-center justify-center h-screen">
          <div className="w-16 h-16 border-4 border-blue-400 border-dashed rounded-full animate-spin"></div>
          <p className="ml-4 text-blue-600 text-xl">Loading...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex flex-col items-center justify-center h-screen">
          <p className="text-red-600 text-lg font-semibold mb-2">Error:</p>
          <p className="text-gray-700">{error}</p>
        </div>
      );
    }

    return <WrappedComponent data={data} {...props} />;
  };
};

export default withLoadingAndError;
