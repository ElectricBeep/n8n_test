"use client";

import { useState } from 'react'
import { Input } from './ui/input'
import { Button } from './ui/button';

type Props = {}

const WeldingInput = (props: Props) => {
  const [input, setInput] = useState("");
  const [responseData, setResponseData] = useState<any>(null);
  const [status, setStatus] = useState('');

  const handleSubmit = async () => {
    if (!input) return;

    try {
      const res = await fetch('/api/welding', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ Nahttyp: input }),
      });

      const data = await res.json();
      setResponseData(data); // store the response object

      if (res.ok) {
        setStatus('Sent successfully!');
        setInput('');
      } else {
        setStatus(`Error: ${data.error}`);
      }
    } catch (error) {
      setStatus('Network error');
      setResponseData({ error: error });
    }
  };

  return (
    <div>
      <label className='font-semibold'>Nahttyp</label>
      <div className='flex items-center gap-x-6 mt-2'>
        <Input
          placeholder='Enter Nahttyp'
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <Button type='button' onClick={handleSubmit}>Submit</Button>
      </div>

      {status && <p className='mt-2'>{status}</p>}

      {/* Display the response as formatted JSON */}
      {responseData && (
        <pre className='mt-4 p-2 bg-gray-100 rounded'>
          {JSON.stringify(responseData.data, null, 2)}
        </pre>
      )}
    </div>
  )
}

export default WeldingInput;
