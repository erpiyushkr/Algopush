assert [round(c,3) for c in grover(4,2)]==[0,0,1,0] and [round(100*grover(8,5,k)[5],1) for k in range(4)]==[12.5,78.1,94.5,33.0]
assert [round(abs(math.sin((2*k+1)*math.asin(8**-.5))),3) for k in range(4)]==[.354,.884,.972,.575] and round(math.pi/4*8**.5,1)==2.2 and 780<math.pi/4*1000<790
for n in (4,8,16,100,1000):
    for k in range(6): assert abs(grover(n,1,k)[1]-math.sin((2*k+1)*math.asin(n**-.5))**2)<1e-9 and abs(sum(grover(n,1,k))-1)<1e-9
assert math.floor(math.pi/4*1000**.5)==24
