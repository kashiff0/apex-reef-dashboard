/* ════════════════════════════════════════════════════════════
   Apex Dashboard — app.js   Vanilla JS. Matches the Hydros-style JSX design exactly.
════════════════════════════════════════════════════════════ */

// ── Icons (base64 PNG, masked with CSS) ───────────────────────────────────────
const IMG = {
  return_pump: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAYAAACOEfKtAAAE50lEQVR4nO2cy24kNRSGP3dDpsMl6g4LshmSzCxYILGEF4DhAZC4PQWPwlsMAsF+CDtWwJoF0gyQJSOS7gmX7oym+7CwrbqkLq5yVaec8Se1Ejkux/XXOT5lH7shEokEjLruDngyAl4hex8C/ANsttGBUAW0wu2JyBfAq6m//a2U+hy4YAtChiTgGNhDi7drhNtDCzlK1dughbswQi5N2QWw7rpToQg4Bg5F5DtgAvwK7JIVLs8GLd6bwEopdQ84pWMRqzowFBRavBPgNvAYeJn6vo9MvcfAbXP9IR0bTQgCzozlHaItsakFrcla8KzLzoUgoAKmaBFI/XQlfd2U59AC04yBt4Adx/o7pn5T0Z0JTUBIRNmhXJhxrl5vvNBn4x0hwIKsG+8Ab6PHt1/IjovWSsdkBV6bdqTPzg4RBdwRkUci8kyu8qzgU1TnEXCHcF7dOmVMIuKmQKAqNinxehsLQ2AM3BWRs4YCngF36Um8kIJI2zHMjqGdT+MgLAEHSRTQkyigJ1FAT6KAnkQBPYkCehIF9KTNYkI6N9GU3nIT10UTAa1w+yLyAL060pSFUuoD4JwbIqSrgHZJ/AE6zzBFJ3cUeqq0MvXqyl4SkR+Af42Q6SSPi2XPaL6aoqhfxm/tGS6dseKdAK8DX5rrPkVnxpbAfVPXpUyAT4A/lVLvo0V0tewRzZfl7Vy4Kj/c2jPqLDCdjDkALs0HEgtb5X53KXsKHIjIiVLqIxH5Cm0le3S/auJigVMR+Rk4b5r+rHqSCjg2lneAtrwV2pJAW5WlTdkEbYlPaR+UumYNnBrP+B2HlZ/K8UaSdKKi+5Vc2+a0ph/bpHH6s8yFrdnPTKO76LEsP7ZN0FbZpsxa4dAYk9z7nBorLHvyMzOgp5/ChOwNT7gqgkvZrYK2hkbR/RdSZYFTsm6bDgJwNUjUlV2iRfuQ7Lg4RIruvxDX98AlOogsSQLB/dzfXcqg5zxth1gRz6lw46EM3kPEyY1dLbCLIHIJfEs4eVknN24yF56QNWUbHPJ1yspCES5NrRs3ceGiILJsWRYKtW58HUEkpL0ptW4cg4gnMYh4EoOIJ00E7GImcuOIQcSTGEQ8iUGkGpsOKPWaGESqmZtcybysQpmAVvl9kht/HoNIrQWWWYXd2P0Tehqz4moQaZMTAfiMdjnlbSPAb0qpd9Bz4ULKgoigzXZOt8dFl8A3JOIOmVr3heoxcK6UuifJIb2uciKhuHKt+0L1a4yQpPhOgRfpJicSAk7iQf17YDpPemoatEmhNEVJorKyW7jtFrhOnNwX3F8tutobs0IL959S6mMR+Rp4g2EdgFkDf9QFD0uTd7P87qz0IqM19fyXP+TL0k/2CfqhfA8cNexLXwhavPdw3JnQptNj4Jj2+wOfkLiuAo5MoJq2aK9rFqltHQsc9se02Sp23GTrQwH5p9pmx1Vf2LHZbjKqtcKmnd43L9dHDGvc6hrncbCpG+aP399UnL8eIC5neRIF9KSpgL0eHR0QzkdrfaLwPuXjhM9Moyoqb6vdRV9RGJIX6tdE5Ee0kHnOlVLv4jAVKmA2gHadd+23OWizNv9oRPnTscthZy3at9cH0a5PECkbD32/XiS0dltjV60fishfqc9D/L5eJKh2fadPRaeLujgPF1q7kUgkEolEIpFIJLJF/gesa+a2Uz34vwAAAABJRU5ErkJggg==",
  skimmer: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAYAAACOEfKtAAAEU0lEQVR4nO2cTZbjNBDHf+r0lpCEAzB0cwU+LgAckhtwg+EEMNvZzgC95uWDXk9SLKwiardjO5ZK8gv6vZf3uu3Icv6uUkklyY60LIDPARccE+Af4Ji4rlnghr8yigWwBDYi8hZYBecOzrmfgB3w7I8tgbtEdfdx8nWaPbwUAjrgKxH5FdjQiLMIzh9pfsTOC0mHyFYcnHM/Ak8YiZhCwI2IvAPe8FK4NiokvBbZiiPw5Jz7AfiTpjlJSgo3cjTt3pAgC2DtPznE0zq/9N6xtqgghYBzDxJdgS0ZKQTcB+3MJRcRYO8/uYU+0jzg5O6bkgXwKCJbObMP/t4CX/vvfBSRk+ThJCIfgQdmbIHQPOUDzVMWzhF3FxzbA395a90nqneIMd4RhWVf7NBx7MRZ6ByIr8+s2cjRmb1pqoCRVAEjuZ9QRse9bfHXdEe63O1eVq4V0HHu2a9a5+78MRVxie/7BZH35kS8VsC1F+8N/cOxjYj84segmoW5OfFgmgWuGDeWXdK4bq4+XxFqEImkChjJtQKO7dmHQ7tL17BuE3PVcxUOeBhICAwN4B2vEw8WbIHHC/eQjCkW+DSQEBgawGtiYYdNeuvYur6pBU7pSPe5J4xz871z7lteTkK1+5HXoHWeeDmJdZhwrauYImAK1AqfnXPf0Ii3FpHfaSamrmXvnPvOX9N8Ji6klICKupsy1d30gWyj7+hKajcmkipgJKVdWIeGd1zO5oy9jk5bZs3+lBZQA8eacxSeep13NOJpQNmlucV+SguolvNFouuE/2ehZBuo7pv6x1pdt5OSAq59Jzr1kgur63ZSLTCS2o2JpAoYSSkBrd0smxuXEtC6oc8WSKoFRlLbwEiqgJGUEHBBHvfK4sYWY+H2uLTNSgwXfQesReStnzowSyxYCBhmRrq4o1m1UC3wAkMWeFPUIBLJrQto7sa3LqD5iMSiDQwnudvETJ5PwdwCLQQMJ7nbxEyezxIrC7w0ye2Y2WqpWHK2gbqrM9uET1DvyqrenAJmnavIVW9uC1xxYxYY0wYe6V4BdQQ+Az61ji8j6potUwX8BLynadNeISI/87obc0+e9yRkxcICobHANrm2+Xehbqzbb5Nx6yMRxSyQlF4bkwvNEG3838lWscYI+NxzrmulVUkXhpd5Sn2fTPSrUGJCe19SVIds7VVXpUVUjjSvH4jOVltZ4D2NWHMRrE2yeZn/SxAxowoYSRUwEisBZ7nRLyDZ/VmuTXnw3Yau5Glf1lrpy17Hlt/5CPwHkSJadaT1hWSXbm7vnPue/i7ERkR+o/sBxJYfur/RWAk4Jnmq+zm6RgPazegjprze35aZNjMbEfkg/XuKP3B5bqR0+dFYBZEhC5z7+dFYRuG+Nmbu54sztK1/aDt+6fKjsYzCuu3ecX7p7H9v9KV/O37p8rNAc3CPvkH/2zfcj4zbmVm6/ChyzJCFLyubksgsXb5SqVQqFRv+BeyvZwKXIm+fAAAAAElFTkSuQmCC",
  wave_r: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAYAAACOEfKtAAABn0lEQVR4nO2aS47DIBAFTZT7X3lmEyQHBRt4baChapnIBorm5+Y4AAAAAADAF38fRtdD4TW6At5BoAgCRRAogkARBIogUASBIggUQaAIAkUQKIJAEQSKIFAEgSIIFEGgCAJFECiCQBEEiiBQZJjAcz7Yc274PboCpZwlhxDCr9/T/3owtcCWyIzP9BLZtbeOw2a4XkWg+r7qZ9XCUzzPZyklYiWBK8m6IyezSeBO4nJEodXbGOR981rhjt5Ipt7GPEXJ4lAaVFUCV4nUu3aEDyXt3TIC76gJlC0F/hrCraPLjUDr08fV+2vKcCPwTOn8lMOyA1x+D5xpMSsWOLrSsfzR9UhxNYSt5OX2gS3vdyXQiu3nwJlAoMi7dw5hNYhAEQSKIFAEgSIIFEGgSNUWZrZzqIJ6nGvOyq2A5d6Xs7DIlhFoyZYReOZqOJOVy2CZF66eTFdaiRViJ2wZgTlaMnNbChy6jVFTijNhcrt1ZOEeSaPXLJRXFno15Lt8zn9K7hPTSe38OG0+5EqMck/GOgc07SocG9oSYSTKAAD68A+dysRjPeUtHQAAAABJRU5ErkJggg==",
  wave_l: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAYAAACOEfKtAAABn0lEQVR4nO2aS47DIBAFTZT7X3lmEyQHBRt4baChapnIBorm5+Y4AAAAAADAF38fRtdD4TW6At5BoAgCRRAogkARBIogUASBIggUQaAIAkUQKIJAEQSKIFAEgSIIFEGgCAJFECiCQBEEiiBQZJjAcz7Yc274PboCpZwlhxDCr9/T/3owtcCWyIzP9BLZtbeOw2a4XkWg+r7qZ9XCUzzPZyklYiWBK8m6IyezSeBO4nJEodXbGOR981rhjt5Ipt7GPEXJ4lAaVFUCV4nUu3aEDyXt3TIC76gJlC0F/hrCraPLjUDr08fV+2vKcCPwTOn8lMOyA1x+D5xpMSsWOLrSsfzR9UhxNYSt5OX2gS3vdyXQiu3nwJlAoMi7dw5hNYhAEQSKIFAEgSIIFEGgSNUWZrZzqIJ6nGvOyq2A5d6Xs7DIlhFoyZYReOZqOJOVy2CZF66eTFdaiRViJ2wZgTlaMnNbChy6jVFTijNhcrt1ZOEeSaPXLJRXFno15Lt8zn9K7hPTSe38OG0+5EqMck/GOgc07SocG9oSYSTKAAD68A+dysRjPeUtHQAAAABJRU5ErkJggg==",
  ato: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAYAAACOEfKtAAAEDklEQVR4nO2cu44cRRRAz51eLCz5sTsESHbgtROMWJGByIhYiIn8E8i/wD/wA4R8ArYDBwTmkSEhIWH5kSAh4Z19CBnM9lyCqtbO9vTMzvSt6nYv90ijnZ5V36o5Xa+eripwHMf5/yKJ4hTAFWCUKF4XTIFDoLQESSGwAG6o6n1gM0G8rtgXkV3gOQaJVoEC3FTVB8ANgsyhUALPReQT4CmgbYJYBY5V9Udgm2HJqyiBZyLyIbDXJoC1zRJCtR2iPAj53sRQkIbU6L+WWAUqsI+xJ+uRkpD/Vu0f2AVOZnqy1pnoCSV0IrvApG2QVMOY7diZjBPE64q92Hk8w1CDUrSB5mrQE0maH+9EjLhAIy7QiAs04gKNuEAjLtCICzTiAo24QCMu0Mh5EFi/l+30p7WhCyyBX4FX8f2reNyZxI2uEsrIS+DnvhI/DwLhdInr9PlMToF/k/83wumStOvNkwBvps5ALoEvgW+AfzPFryiA25z+Hv/EtOvt4BvAHeBiygzkLIFTwpfLWaWkIf4G8C6nS38J/JYjA7kEXgB2MsVehSapO4R8JSXnMOZ1e9ieJT9DHwf2jgs04gKNuEAjLtCICzTiAo24QCMu0IgLNOICjbhAIy7QiAs04gKNuEAjLtCICzTiAo24QCMu0EjO58IFyyf55HhKliK9avsCCFsCzL6fi59LYAG8B/zSlOjM/1NKLBOkJ5xsX6Ai8pmqfgtIXJQ4t7I9lcBq3dmYkwWMF4D3l5yTugQWa6RX5bc+d2crytsGDuI5Y+Cqqt5vWtmeqg2ciMinzC8bLZa8crBqelV+D2qfVyvw615GLFjZnrIETghXRwjtRl8zE1aZXHlMmLtzqfb5ldrx5bMCpdo3poq1SdiI4h7NW6AsvJKJKAmTLVeRuM/89LgN4GNOOsDvgY/i8QsReQd4UT8hFVUpPBSRD2huHrZU9QfyLswuWU1gU+mq15ozS2COXrhk+RL6oS3MXooPpI2clznSsxQ0t2+rUPdxtO4JQ6cArovI57TbiWOsqj8R2ugDEbkbx4Vbi07oWmDTgDt1/CPCbdfhzGersnYJ7KINLAhX8C1gJCJ3mB/ApuIgxh8RLtIm641HqwtcVf+qF57S084kAtxS1ceq+md87anqVPMwjfGrtB4Dt1i9tFf5faKqf6nqd/HvkzXjJGMc5R1nEnYWx1HiOuPOAthR1Yeq+khVHxImqDeW5NxVWICrixLvgCKmv07JuaSqXxLWkwhwMR7Xb/uA/AKV0N71tTlZGdNft+2q34EsvCPJ3QtPRGRX+9sedL/l5mJHBGkjQgeysDfuolHsc4PathvNXlPVr4C3gT9E5Avg99SZO8+MCBK/Bq7ht7ytEEI17nzo4jiOMxT+A2Yg9HZ5qlxrAAAAAElFTkSuQmCC",
  heater: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAYAAACOEfKtAAAD8klEQVR4nO2cTWskVRSGn5MaBAd6epIIGtQZZ1y4EERwlm4VNy5du9CtH0vX+gfUpf9AcS+aH6DMUhEmkAlk0JkRhpkkomKY7tfFrUqXnf64Vbe/qvo80FSqUxUuD+fWvffUuQGnKhclfQI8JenTjWW3poF0gCw/YsttS+O4JOkr4A/gGnDgEVid/0WgC6xHVhwvLLUZzcOAC8ArhOB71QXWIwNOALnAanTy47GZvQ+c+DMwnq6kz4FL+fkJcOwC4+kwiMA/l9mQJtKV9K2kHyV9DzxX/MIjMJ5O6eezCHSB09lgjDwIc5o2kxEe+jGB0icMDL3SdxvAjqQv879zYmYfA8fFBW0WmAFXJf0AXI64/sjM3gQOCRLL8p5hkDdYiwg0grxd4CqDpdckLkvaNbM3gDvA07m8HYLMPiNG37ZmY7Yk3QReIE5eQQ+4Y2ZvS/qMEHmFvHtm9gFwt3xDWwVuS9oDtmvc+w/wE/AkwU8h70PgXn5+Rlu7cF1OgVvAxfx8ojxo5zTGCING1d51CvyaHyFCHrRT4Ga+WtiscE8tedA+gUYQt0l8BPaAPQbyAO7HyIP2CexK+hroVrgnA14CnsjP/46V10Yy4DVJj1SdfyX9Iul36o3ejScDrks6kNSvIVCSHkt6QAWBbenCxbJtF7hC/fltlUk30A6BZXmxy7Zx9IAjQDNoVyMouu3tvPuV6eXPwl6F7nsbuE6FCG7ySmRS5BVr2nckfUPcqFzOxkRHYFPXwtPkHeZZlUPS8oGtZFK3LXfDlGdha3F5Cbi8BFxeAi4vAZeXgMtLwOUl4PIScHkJuLwEXF4CGXDN5dVjA7giaU/hncTjksRGyFtmOisDnlWoO35+6PuXgd9KKamVTTEtS2CRz/uO8yn0DOia2VusuDxYzjuR4WTocBseNiHyChYtcFjeuB5wRAPkwWIFDsvrEepRGiFqHIsSOE7e6ZjrOwtsWxKLaGRVeV0N6pJXnnmPwsPyAH5mvLyCPnDXzN6jVBG/iswzAse9eox55g3vzVhZ5iVw0nvbmFXFyIr4VWQeAqfVquwAfzG+9q5cHbrS3RdmLzCmYuB1M3uX0QWMZXn3Z9y2uTDLQaRKuYUIu4C+YGgfmpl9xBpWh9bJ520Q6la6pU9sHUur8GRoAi4vAZeXgMtLwOUl4PIScHk1yAj7zraBF11eNYqI25f0QNJDlxfPpO5a0Jd0gMs7hzFdniQ9Am7g8s6xlXfbSfKKCNwHtpbd4GUyauFuhIX9tMgqrmvqZp2ZMEqgCInMaan3Xn7d2mzMiyXmGVhrY9464ZPmGTA8Dyw++7i8M6Z1v1H//WxtdjU6juM4k/kPj51Ya5CeF/EAAAAASUVORK5CYII=",
  light: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAYAAACOEfKtAAADRklEQVR4nO2bu27UQBSGv7NehYZLLk2UFEmJhBQJJHgDKHgNXoBnoecN0iPIG0CBhIREmTR0uaE0ieIcCs9sNo7XHu/Oeseb80lRLPvszJnf4zP/JmMwDMMwDMMwDMMwjIeFzKHNAfDYHV8AN3Pooy0p5lTJANhW1X1V3Qe23bmlzSn24DZV9ROwBWy5483IfSSVU8xH+JmqfqZI1N+YG+CviHwAziP2lUxO83i8BhOOF8nccorZ2LmIfOTuXa061yVzzyn2DLkIPNclc81pWHMtA57STuQnFedWXVuLIkZON8A/IC9fmLSIZMCOqn5znYWiwOFYRxmwW9NPF8TI6UxE3gFHlESsmoFevANgh3Z3KnfJjrPWso3YxMhpVVUPROQtJRHLj6cwvXierPSTArPmVJ5Uo9lbnsbrqvqdYopPO/hynUhBxFg55cChiLwBTuD+Iyw0F9h7hTSg09RoymnS+DMKfUYTr24VruIK+B2QQJ/JgBfASkhwGwG9eFdTJNUncopxBokY6vF8o8sunif4SWtjkpf5sa0iaLxDbr9xwPSGN6cwrELzCte32CqEwksOhsCuqn4FVETe017ES+CXSyoD9oBHSxJbhQBrqvoFWB2o6g8K37dOe/GuXTKX7tgnd70EsXX4GbgxdAezUK4VdbWjb7GNxPhzVrmG1NWUvsU2MquAQ25ryND93qPaX/YtNoipPzjGI+AVYata32IbiSEgLZPoW2wtsQRMwa916QNHxBAwBb/WpQ+8w6yLSAp+bRE+cEQMG5OCXzMfmGhsI+YDzQfONbYR84EzYj4wgRmYgl8zH5hgbBDmAyP4wNMZG0nBry3OB4rIa4rNNycUhbUNKfi1RfhApZh4x34V8v+Vy1T1D7BR+kAO/GTyTE1htYwdmwEvK64fi8hz18Zg6A5O3cWycKGk4Ne69IF+BrZaRFLYZdUlQeMNFbDVhpslYIVivI0itimevlHbnTVG29VnhWLVWnaCy1VZQAXOqN9k+dBq4Tg5hT4ju1eugaeTdqMb5MCR08e7lnsCqgu6txv9gePF87qMZmDs90SWlYnvidTtxvLfUFJ5YXCRTHxTyTAMwzAMwzAMwzAMwzAMwzC64T+TmKoZeAFIzAAAAABJRU5ErkJggg==",
  backup_heater: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAYAAACOEfKtAAAD8klEQVR4nO2cTWskVRSGn5MaBAd6epIIGtQZZ1y4EERwlm4VNy5du9CtH0vX+gfUpf9AcS+aH6DMUhEmkAlk0JkRhpkkomKY7tfFrUqXnf64Vbe/qvo80FSqUxUuD+fWvffUuQGnKhclfQI8JenTjWW3poF0gCw/YsttS+O4JOkr4A/gGnDgEVid/0WgC6xHVhwvLLUZzcOAC8ArhOB71QXWIwNOALnAanTy47GZvQ+c+DMwnq6kz4FL+fkJcOwC4+kwiMA/l9mQJtKV9K2kHyV9DzxX/MIjMJ5O6eezCHSB09lgjDwIc5o2kxEe+jGB0icMDL3SdxvAjqQv879zYmYfA8fFBW0WmAFXJf0AXI64/sjM3gQOCRLL8p5hkDdYiwg0grxd4CqDpdckLkvaNbM3gDvA07m8HYLMPiNG37ZmY7Yk3QReIE5eQQ+4Y2ZvS/qMEHmFvHtm9gFwt3xDWwVuS9oDtmvc+w/wE/AkwU8h70PgXn5+Rlu7cF1OgVvAxfx8ojxo5zTGCING1d51CvyaHyFCHrRT4Ga+WtiscE8tedA+gUYQt0l8BPaAPQbyAO7HyIP2CexK+hroVrgnA14CnsjP/46V10Yy4DVJj1SdfyX9Iul36o3ejScDrks6kNSvIVCSHkt6QAWBbenCxbJtF7hC/fltlUk30A6BZXmxy7Zx9IAjQDNoVyMouu3tvPuV6eXPwl6F7nsbuE6FCG7ySmRS5BVr2nckfUPcqFzOxkRHYFPXwtPkHeZZlUPS8oGtZFK3LXfDlGdha3F5Cbi8BFxeAi4vAZeXgMtLwOUl4PIScHkJuLwEXF4CGXDN5dVjA7giaU/hncTjksRGyFtmOisDnlWoO35+6PuXgd9KKamVTTEtS2CRz/uO8yn0DOia2VusuDxYzjuR4WTocBseNiHyChYtcFjeuB5wRAPkwWIFDsvrEepRGiFqHIsSOE7e6ZjrOwtsWxKLaGRVeV0N6pJXnnmPwsPyAH5mvLyCPnDXzN6jVBG/iswzAse9eox55g3vzVhZ5iVw0nvbmFXFyIr4VWQeAqfVquwAfzG+9q5cHbrS3RdmLzCmYuB1M3uX0QWMZXn3Z9y2uTDLQaRKuYUIu4C+YGgfmpl9xBpWh9bJ520Q6la6pU9sHUur8GRoAi4vAZeXgMtLwOUl4PIScHk1yAj7zraBF11eNYqI25f0QNJDlxfPpO5a0Jd0gMs7hzFdniQ9Am7g8s6xlXfbSfKKCNwHtpbd4GUyauFuhIX9tMgqrmvqZp2ZMEqgCInMaan3Xn7d2mzMiyXmGVhrY9464ZPmGTA8Dyw++7i8M6Z1v1H//WxtdjU6juM4k/kPj51Ya5CeF/EAAAAASUVORK5CYII=",
  reactor: null,
};

// ── Constants ─────────────────────────────────────────────────────────────────
const SC = { Off: '#ef4444', Auto: '#3b82f6', On: '#22c55e' };
const F  = "'DM Sans', sans-serif";
const M  = "'JetBrains Mono', monospace";

const ALARMS_STATIC = [
  { name:'High Temp', icon:'🔺', color:'#ef4444', count:0 },
  { name:'Low Temp',  icon:'🔻', color:'#22d3ee', count:0 },
  { name:'pH Range',  icon:'⚗️', color:'#f59e0b', count:0 },
  { name:'Power',     icon:'⚡', color:'#f97316', count:0 },
  { name:'Leak',      icon:'💧', color:'#3b82f6', count:0 },
  { name:'Equipment', icon:'⚙️', color:'#ec4899', count:0 },
];
const LOG_STATIC = [
  { time:'—', event:'Waiting for connection…', type:'info' },
];
const KALK_7DAY = [
  { day:'Mon',min:8.2 },{ day:'Tue',min:12.5 },{ day:'Wed',min:11.1 },
  { day:'Thu',min:14.3 },{ day:'Fri',min:9.7 },{ day:'Sat',min:13.8 },
  { day:'Sun',min:12.3 },
];
const PROGRAMS_STATIC = {
  rtp:{ name:'Return Pump',    fb:'OFF', stmts:['Set ON','If Power Off Then OFF','Defer 005:00 Then ON'] },
  skm:{ name:'Skimmer',        fb:'OFF', stmts:['Set ON','If FeedA 000 Then OFF','Min Time 015:00 Then OFF'] },
  htr:{ name:'Heater',         fb:'OFF', stmts:['Set OFF','If Temp < 77.0 Then ON','If Temp > 78.5 Then OFF'] },
  bkh:{ name:'Backup Heater',  fb:'OFF', stmts:['Set OFF','If Temp < 76.0 Then ON','If Temp > 77.5 Then OFF','Defer 010:00 Then ON'] },
  ato:{ name:'ATO',            fb:'OFF', stmts:['Set OFF','If Switch1 OPEN Then ON','If Switch1 CLOSED Then OFF','Max Time 005:00 Then OFF'] },
  klk:{ name:'Kalk Doser',     fb:'OFF', stmts:['Set OFF','If pH < 8.30 Then ON','If pH > 8.40 Then OFF','If Time 22:00 to 08:00 Then OFF','Max Time 003:00 Then OFF'] },
  lt1:{ name:'Light 1',        fb:'OFF', stmts:['Set OFF','If Time 09:00 to 21:00 Then ON','If Temp > 82.0 Then OFF'] },
  wvr:{ name:'Wave Right',     fb:'OFF', stmts:['Set ON','If FeedA 000 Then OFF','OSC 010:00/010:00 ON/OFF'] },
};
const REF_PATTERNS = [
  { t:'Heater w/ hysteresis',    c:'Fallback OFF\nSet OFF\nIf Temp < 77.0 Then ON\nIf Temp > 78.5 Then OFF\nMin Time 010:00 Then OFF' },
  { t:'ATO w/ safety max time',  c:'Fallback OFF\nSet OFF\nIf Switch1 OPEN Then ON\nMax Time 005:00 Then OFF' },
  { t:'Kalk doser (pH driven)',   c:'Fallback OFF\nSet OFF\nIf pH < 8.30 Then ON\nIf pH > 8.40 Then OFF\nMax Time 003:00 Then OFF' },
  { t:'Backup heater w/ defer',   c:'Fallback OFF\nSet OFF\nIf Temp < 76.0 Then ON\nDefer 010:00 Then ON' },
];

// Default outlets (shown before Apex data loads)
const DEFAULT_OUTLETS = [
  { did:'base_Var1', name:'ReturnPmp', abbr:'RTP', state:'AON', iconKey:'return_pump', primary:true },
  { did:'base_Var2', name:'Skimmer',   abbr:'SKM', state:'AON', iconKey:'skimmer',     primary:true },
  { did:'base_Var3', name:'WaveRight', abbr:'WVR', state:'AON', iconKey:'wave_r',      primary:true },
  { did:'base_Var4', name:'WaveLeft',  abbr:'WVL', state:'AON', iconKey:'wave_l',      primary:true },
  { did:'base_Var5', name:'ATO',       abbr:'ATO', state:'AON', iconKey:'ato',         primary:true },
  { did:'base_Var6', name:'Heater',    abbr:'HTR', state:'AOF', iconKey:'heater',      primary:false },
  { did:'base_Var7', name:'Light1',    abbr:'LT1', state:'MON', iconKey:'light',       primary:false },
  { did:'base_Var8', name:'Light2',    abbr:'LT2', state:'MON', iconKey:'light',       primary:false },
  { did:'base_Var9', name:'BKHeater',  abbr:'BKH', state:'AOF', iconKey:'backup_heater',primary:false },
  { did:'base_Var10',name:'Reactor',   abbr:'RCT', state:'AON', iconKey:'reactor',     primary:false },
];

// ── State ─────────────────────────────────────────────────────────────────────
const S = {
  tab:             'dashboard',
  connected:       false,
  lastUpdate:      null,
  systemName:      '',
  outlets:         DEFAULT_OUTLETS,
  probes:          [],
  moreOpen:        false,
  alerts:          [
    { name:'Sound Alarm',   on:false },
    { name:'Sound Warning', on:false },
    { name:'Email Alert',   on:false },
  ],
  feedActive:      false,
  wcActive:        false,
  // Programming tab
  allOutputs:      [],        // all outputs from Apex (outlet, virtual, afs, alert)
  selectedDid:     null,      // currently selected output DID in programming tab
  progSaving:      false,
  progSaveMsg:     null,
  livePrograms:    {},        // did -> program text
  liveOconf:       {},        // did -> full oconf object (needed for PUT back to Apex)
  refOpen:         false,
  // Legacy static (unused once real data loads)
  progTab:         Object.keys(PROGRAMS_STATIC)[0],
  progView:        'visual',
  // AI
  aiInsights:        null,
  aiInsightLoading:  false,
  aiInsightError:    null,
  chatOpen:          false,
  chatMessages:      [],
  chatLoading:       false,
  apiKeySet:         false,
  // Water quality
  wqTab:           'log',     // 'log' | 'add' | 'compare'
  wqRecords:       [],
  wqCompare:       [],
  wqForm:          { date: new Date().toISOString().slice(0,10), type:'manual', source:'', params:{}, notes:'' },
  wqAddError:      null,
  // Jebao devices
  jebaoDevices:    [],        // snapshot from /api/jebao/devices
  jebaoLoaded:     false,
  jebaoDiscovering:false,
  jebaoDiscovered: null,      // null = never scanned; [] = scanned, none found
  jebaoError:      null,
  jebaoBusy:       {},        // deviceId -> true while a control call is in flight
  jebaoAddIp:      '',        // "Add by IP" field (kept in state so re-renders don't clear it)
  jebaoAddingIp:   false,
  jebaoNotice:     null,      // non-error status line under the scan card
  // Sensor history
  sensorHistory:   {},        // probe name -> last 20 values
  outletHistory:   [],        // 7-day runtime [{date,label,minutes}]
  probeHistory:    { Temp: [], pH: [] },
  pollTimer:       null,
};

// ── Confirm modal (markup lives in index.html) ────────────────────────────────
function showModal(msg, onConfirm) {
  const overlay = document.getElementById('modal-overlay');
  document.getElementById('modal-msg').textContent = msg;
  const confirmBtn = document.getElementById('modal-confirm');
  const fresh = confirmBtn.cloneNode(true);   // drop any previous confirm handler
  confirmBtn.parentNode.replaceChild(fresh, confirmBtn);
  fresh.addEventListener('click', () => {
    overlay.classList.add('hidden');
    onConfirm();
  });
  overlay.classList.remove('hidden');
}

// ── API ───────────────────────────────────────────────────────────────────────
const API = {
  async get(path) {
    const res = await fetch(path);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
    return data;
  },
  async put(path, body) {
    const res = await fetch(path, { method:'PUT', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body) });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
    return data;
  },
  async post(path, body) {
    const res = await fetch(path, { method:'POST', headers:{'Content-Type':'application/json'}, body: body ? JSON.stringify(body) : undefined });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
    return data;
  },
  async del(path) {
    const res = await fetch(path, { method:'DELETE' });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
    return data;
  },
};

// ── Apex data helpers ─────────────────────────────────────────────────────────
function parseOutletMode(stateStr) {
  if (!stateStr) return 'Off';
  const s = stateStr.toUpperCase();
  if (s==='MON'||s==='ON') return 'On';
  if (s==='MOF'||s==='OFF') return 'Off';
  // AON, AOF, TON, TOF = Auto mode
  return 'Auto';
}

function stateLabel(stateStr) {
  const m = { AON:'Auto·On', AOF:'Auto·Off', MON:'Manual On', MOF:'Manual Off', TON:'Timer·On', TOF:'Timer·Off', ON:'On', OFF:'Off', TBL:'Schedule' };
  return m[(stateStr||'').toUpperCase()] || stateStr || '—';
}

function outletIconKey(name) {
  const n = (name||'').toLowerCase();
  if (/return|rtn|pump/i.test(n))     return 'return_pump';
  if (/skimmer|skim/i.test(n))         return 'skimmer';
  if (/wave.*r|wvr|flow.*r/i.test(n)) return 'wave_r';
  if (/wave.*l|wvl|flow.*l/i.test(n)) return 'wave_l';
  if (/ato|top.?off/i.test(n))         return 'ato';
  if (/backup|bkh/i.test(n))           return 'backup_heater';
  if (/heat|htr/i.test(n))             return 'heater';
  if (/light|led|lum|lt/i.test(n))     return 'light';
  if (/reactor|rct|kalk|doser/i.test(n)) return 'reactor';
  return 'reactor';
}

function abbrevName(name) {
  const n = (name||'').toUpperCase();
  const m = { RETURNPMP:'RTP',SKIMMER:'SKM',WAVERIGHT:'WVR',WAVELEFT:'WVL',ATO:'ATO',HEATER:'HTR',BKHEATER:'BKH',LIGHT1:'LT1',LIGHT2:'LT2',REACTOR:'RCT' };
  if (m[n]) return m[n];
  return name.replace(/[aeiou]/gi,'').slice(0,3).toUpperCase() || name.slice(0,3).toUpperCase();
}

function processStatus(data) {
  // Apex /rest/status top-level keys: system, outputs, inputs, modules, nstat, feed, power
  // (No wrapper — data is flat at the top level)

  // ── System info ───────────────────────────────────────────────────────────
  const sys = data.system || data.istat || data;
  S.systemName = sys.hostname || sys.serial || sys.type || '';

  // ── Outlets (outputs[]) ───────────────────────────────────────────────────
  const rawOutlets = data.outputs || data.outlet || data.Outputs || [];
  console.log('[apex] outputs:', rawOutlets.length, rawOutlets[0]);

  if (rawOutlets.length) {
    // Only controllable outlet types — skip alert, virtual, afs, etc.
    const controllable = rawOutlets.filter(o => o.type === 'outlet' || o.type === 'dos');
    S.outlets = controllable.map((o, i) => {
      // state lives in o.status[0] (array of strings) on modern firmware
      const rawState = Array.isArray(o.status) ? (o.status[0] || 'AOF') : (o.state || 'AOF');
      return {
        did:     o.did  || `outlet_${i}`,
        name:    o.name || `Outlet ${i+1}`,
        abbr:    abbrevName(o.name || ''),
        state:   rawState,
        iconKey: outletIconKey(o.name || ''),
        primary: i < 5,
        type:    o.type || 'outlet',
      };
    });
  }

  // ── Inputs / Probes (inputs[]) ────────────────────────────────────────────
  const rawProbes = data.inputs || data.probe || data.sensor || [];
  console.log('[apex] inputs:', rawProbes.length, rawProbes[0]);

  if (rawProbes.length) {
    // Only keep numeric probes (skip link/alert/digital types)
    S.probes = rawProbes.filter(p => {
      const v = parseFloat(p.value);
      return !isNaN(v);
    });
    console.log('[apex] numeric probes:', S.probes.map(p => `${p.name}=${p.value}(${p.type})`));

    S.probes.forEach(p => {
      const key = p.name || p.did;
      if (!S.sensorHistory[key]) S.sensorHistory[key] = [];
      const val = parseFloat(p.value);
      S.sensorHistory[key].push(val);
      if (S.sensorHistory[key].length > 20) S.sensorHistory[key].shift();
    });
  }
}

// ── SVG Arc Gauge ─────────────────────────────────────────────────────────────
function arcGaugeSVG(value, min, max, color, unit, label, history, size=140) {
  const pct = Math.max(0, Math.min(1, (value - min) / (max - min)));
  const sa=135, sw=270, ea=sa+sw*pct;
  const r=size/2-12, cx=size/2, cy=size/2;
  const xy = a => { const rd=(a-90)*Math.PI/180; return [cx+r*Math.cos(rd), cy+r*Math.sin(rd)]; };
  const [sx,sy]=xy(sa), [ex,ey]=xy(sa+sw), [ax,ay]=xy(ea);
  const track = `M ${sx.toFixed(2)} ${sy.toFixed(2)} A ${r} ${r} 0 1 1 ${ex.toFixed(2)} ${ey.toFixed(2)}`;
  const lg = (ea-sa) > 180 ? 1 : 0;
  const active = pct > 0.001 ? `M ${sx.toFixed(2)} ${sy.toFixed(2)} A ${r} ${r} 0 ${lg} 1 ${ax.toFixed(2)} ${ay.toFixed(2)}` : '';
  const gid = `arc${color.replace('#','')}`;

  // Sparkline
  const gW=size-24, gH=20, baseY=cy+r-4+gH;
  let sparkSVG = '';
  if (history && history.length > 1) {
    const mn=Math.min(...history)-.1, mx=Math.max(...history)+.1;
    const pts = history.map((v,i) => `${(12+(i/(history.length-1))*gW).toFixed(1)},${(baseY-((v-mn)/(mx-mn))*gH).toFixed(1)}`).join(' ');
    sparkSVG = `
      <polygon points="12,${baseY} ${pts} ${(12+gW).toFixed(1)},${baseY}" fill="url(#${gid}fill)" opacity="0.5"/>
      <polyline points="${pts}" fill="none" stroke="${color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.5"/>`;
  }

  return `<div style="display:flex;flex-direction:column;align-items:center">
    <svg width="${size}" height="${size-10}" viewBox="0 0 ${size} ${size}">
      <defs>
        <linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${color}" stop-opacity="0.6"/>
          <stop offset="100%" stop-color="${color}"/>
        </linearGradient>
        <linearGradient id="${gid}fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${color}" stop-opacity="0.15"/>
          <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
        </linearGradient>
        <filter id="${gid}g"><feGaussianBlur stdDeviation="3" result="g"/>
          <feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <path d="${track}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="6" stroke-linecap="round"/>
      ${active ? `<path d="${active}" fill="none" stroke="url(#${gid})" stroke-width="6" stroke-linecap="round" filter="url(#${gid}g)"/>` : ''}
      <circle cx="${ax.toFixed(2)}" cy="${ay.toFixed(2)}" r="5" fill="${color}" filter="url(#${gid}g)"/>
      <circle cx="${ax.toFixed(2)}" cy="${ay.toFixed(2)}" r="2.5" fill="#fff"/>
      <text x="${cx}" y="${cy-2}" text-anchor="middle" fill="#fff" font-size="28" font-weight="300" font-family="${F}">${value}</text>
      <text x="${cx}" y="${cy+14}" text-anchor="middle" fill="rgba(255,255,255,0.35)" font-size="10" font-weight="500" font-family="${F}">${unit}</text>
      ${sparkSVG}
    </svg>
    <span style="font-size:10px;font-weight:500;color:rgba(255,255,255,0.45);text-transform:uppercase;letter-spacing:0.06em;margin-top:-4px">${label}</span>
  </div>`;
}

// ── Masked icon HTML ──────────────────────────────────────────────────────────
function maskedIcon(iconKey, color, flip=false, size=20) {
  const src = IMG[iconKey];
  if (!src) {
    // SVG fallback for reactor
    return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}">
      <path d="M3,3V5A2,2 0 0,1 5,7V11A2,2 0 0,0 7,13H8.83C8.42,13.6 8.14,14.28 8.04,15H3V17H8.04C8.36,18.87 9.79,20.36 11.59,20.82L10,22H14L12.41,20.82C14.21,20.36 15.64,18.87 15.96,17H21V15H15.96C15.86,14.28 15.58,13.6 15.17,13H17A2,2 0 0,0 19,11V7A2,2 0 0,1 21,5V3H19V5L17,7V11H15V7L13,5V3H11V5L9,7V11H7V7L5,5V3H3M12,15A2,2 0 0,1 14,17A2,2 0 0,1 12,19A2,2 0 0,1 10,17A2,2 0 0,1 12,15Z"/>
    </svg>`;
  }
  const transform = flip ? 'scaleX(-1)' : 'none';
  return `<div style="width:${size}px;height:${size}px;background-color:${color};
    -webkit-mask-image:url(${src});-webkit-mask-size:contain;-webkit-mask-repeat:no-repeat;-webkit-mask-position:center;
    mask-image:url(${src});mask-size:contain;mask-repeat:no-repeat;mask-position:center;
    transform:${transform};transition:background-color 0.2s ease"></div>`;
}

// ── Toggle switch HTML ────────────────────────────────────────────────────────
function toggleHTML(on, dataAttr) {
  return `<button ${dataAttr} style="width:38px;height:20px;border-radius:10px;border:none;cursor:pointer;
    background:${on?'#22c55e':'rgba(255,255,255,0.1)'};position:relative;padding:0;transition:background 0.2s ease;flex-shrink:0">
    <div style="width:14px;height:14px;border-radius:50%;background:#fff;position:absolute;top:3px;
      left:${on?'21px':'3px'};transition:left 0.2s ease"></div>
  </button>`;
}

// ── Outlet row HTML ───────────────────────────────────────────────────────────
function outletRowHTML(outlet, animated=false) {
  const raw   = (outlet.state || '').toUpperCase();
  // Is the outlet in auto mode or manual?
  const isAuto   = raw.startsWith('A') || raw.startsWith('T');
  const isManOn  = raw === 'MON';
  const isManOff = raw === 'MOF';
  // Is power actually flowing right now?
  const running  = raw === 'AON' || raw === 'MON' || raw === 'TON';

  const flip = outlet.iconKey === 'wave_l';

  // Icon color: green when running, red when manually off, grey when auto-off
  const iconColor = running ? '#22c55e' : isManOff ? '#ef444488' : 'rgba(255,255,255,0.2)';
  const iconBg    = running ? '#22c55e18' : isManOff ? '#ef444410' : 'rgba(255,255,255,0.04)';
  const iconGlow  = running ? '0 0 10px #22c55e44' : 'none';
  const icon      = maskedIcon(outlet.iconKey, iconColor, flip);

  // Auto button color reflects actual running state when in auto mode
  const autoColor = running ? '#22c55e' : '#ef4444';

  return `<div style="display:flex;align-items:center;gap:10px;padding:7px 12px;border-radius:12px;
    background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);
    transition:all 0.25s ease;${animated?'animation:fadeSlideIn 0.25s ease':''}">
    <div style="width:36px;height:36px;border-radius:10px;background:${iconBg};
      box-shadow:${iconGlow};
      display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all 0.25s ease">
      ${icon}
    </div>
    <span style="font-size:10px;font-weight:600;color:rgba(255,255,255,0.4);letter-spacing:0.06em;
      font-family:${F};width:28px;flex-shrink:0;text-align:center">${outlet.abbr}</span>
    <div style="flex:1"></div>
    <div style="display:flex;gap:3px">
      ${[
        { label:'Off',  active: isManOff, color:'#ef4444' },
        { label:'Auto', active: isAuto,   color: isAuto ? autoColor : '#3b82f6' },
        { label:'On',   active: isManOn,  color:'#22c55e' },
      ].map(({ label, active, color }) =>
        `<button data-outlet-did="${outlet.did}" data-outlet-mode="${label.toLowerCase()}"
          style="padding:6px 12px;border-radius:7px;cursor:pointer;font-size:9px;font-weight:700;
          letter-spacing:0.06em;font-family:${F};text-transform:uppercase;
          background:${active ? color+'22' : 'rgba(255,255,255,0.02)'};
          border:1px solid ${active ? color+'66' : 'rgba(255,255,255,0.06)'};
          color:${active ? color : 'rgba(255,255,255,0.18)'};
          transition:all 0.15s ease;min-width:42px;
          box-shadow:${active ? `0 0 8px ${color}33` : 'none'}">${label}</button>`
      ).join('')}
    </div>
  </div>`;
}

// ── Syntax highlighting ───────────────────────────────────────────────────────
function codeHL(line) {
  const keywords = ['Fallback','Set','If','Then','Min Time','Max Time','Defer','OSC'];
  let out = line;
  keywords.forEach(kw => {
    out = out.replace(new RegExp(`\\b(${kw})\\b`, 'g'), `<span style="color:#a78bfa">$1</span>`);
  });
  out = out.replace(/\b(ON)\b/g, '<span style="color:#22c55e">$1</span>');
  out = out.replace(/\b(OFF)\b/g, '<span style="color:#ef4444">$1</span>');
  out = out.replace(/\b(OPEN|CLOSED)\b/g, '<span style="color:#f59e0b">$1</span>');
  return `<div style="color:rgba(255,255,255,0.5)">${out}</div>`;
}

// ── Camera feed ───────────────────────────────────────────────────────────────
function cameraFeedHTML(label, gradient) {
  return `<div style="background:rgba(255,255,255,0.03);border-radius:16px;border:1px solid rgba(255,255,255,0.06);overflow:hidden">
    <div style="height:160px;background:${gradient};display:flex;align-items:center;justify-content:center;position:relative">
      <div style="position:absolute;inset:0;opacity:0.05;background-image:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(255,255,255,0.1) 2px,rgba(255,255,255,0.1) 4px)"></div>
      <div style="width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:center;font-size:16px;color:rgba(255,255,255,0.4)">▶</div>
      <div style="position:absolute;top:10px;left:10px;display:flex;align-items:center;gap:5px;background:rgba(0,0,0,0.5);backdrop-filter:blur(6px);border-radius:6px;padding:3px 7px">
        <div style="width:5px;height:5px;border-radius:50%;background:#ef4444;box-shadow:0 0 5px rgba(239,68,68,0.6);animation:pulse 2s infinite"></div>
        <span style="font-size:8px;font-weight:600;color:#fff;letter-spacing:0.08em">LIVE</span>
      </div>
    </div>
    <div style="padding:9px 14px;background:rgba(0,0,0,0.3);font-size:11px;font-weight:500;color:rgba(255,255,255,0.7)">${label}</div>
  </div>`;
}

// ── Kalk bar chart ────────────────────────────────────────────────────────────
function kalkGraphHTML() {
  const data   = S.outletHistory.length ? S.outletHistory
    : Array.from({length:7},(_,i)=>{
        const d=new Date(); d.setDate(d.getDate()-(6-i));
        return {date:d.toISOString().slice(0,10),label:d.toLocaleDateString('en-US',{weekday:'short',month:'numeric',day:'numeric'}),minutes:0};
      });
  const maxVal = Math.max(...data.map(d=>d.minutes), 1) * 1.15;
  const today  = new Date().toISOString().slice(0,10);
  const todayMins = (data.find(d=>d.date===today)||{}).minutes || 0;

  const bars = data.map(d => {
    const pct     = (d.minutes / maxVal) * 100;
    const isToday = d.date === today;
    // Label: show "Sat 4/5" style
    const [weekday, ...rest] = d.label.split(', ');
    const shortLabel = weekday + (rest.length ? ' '+rest.join('') : '');
    return `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px">
      <span style="font-size:8px;color:${isToday?'#22d3ee':'rgba(255,255,255,0.3)'};font-weight:${isToday?600:400}">${d.minutes||''}</span>
      <div style="flex:1;width:100%;display:flex;align-items:flex-end">
        <div style="width:100%;border-radius:4px 4px 2px 2px;height:${Math.max(pct,d.minutes?4:0)}%;min-height:${d.minutes?4:0}px;
          background:${isToday?'linear-gradient(180deg,#22d3ee 0%,rgba(34,211,238,0.4) 100%)':'linear-gradient(180deg,rgba(34,211,238,0.45) 0%,rgba(34,211,238,0.12) 100%)'};
          transition:height 0.3s ease"></div>
      </div>
      <span style="font-size:7px;color:${isToday?'rgba(255,255,255,0.65)':'rgba(255,255,255,0.22)'};font-weight:${isToday?600:400};text-align:center;line-height:1.3;white-space:nowrap">${shortLabel}</span>
    </div>`;
  }).join('');

  return `<div style="background:rgba(255,255,255,0.03);border-radius:16px;border:1px solid rgba(255,255,255,0.06);padding:16px 16px 12px">
    <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px">
      <span style="font-size:10px;font-weight:500;color:rgba(255,255,255,0.35);text-transform:uppercase;letter-spacing:0.08em">Doser Runtime — 7 Day</span>
      <span style="font-size:18px;font-weight:300;color:#22d3ee">${todayMins}<span style="font-size:10px;color:rgba(255,255,255,0.3);margin-left:2px">min today</span></span>
    </div>
    <div style="display:flex;align-items:flex-end;gap:6px;height:80px">${bars}</div>
  </div>`;
}

// ── Section label ─────────────────────────────────────────────────────────────
const ST = (text) => `<div style="font-size:10px;font-weight:500;color:rgba(255,255,255,0.35);
  text-transform:uppercase;letter-spacing:0.08em;margin-bottom:12px">${text}</div>`;

// ── Card wrapper ──────────────────────────────────────────────────────────────
const Card = (content, extraStyle='') =>
  `<div style="background:rgba(255,255,255,0.03);border-radius:16px;border:1px solid rgba(255,255,255,0.06);${extraStyle}">${content}</div>`;

// ── Dashboard tab ─────────────────────────────────────────────────────────────
function dashboardHTML() {
  // Probe lookup helpers
  const probe = (type) => S.probes.find(p => (p.type||p.name||'').toLowerCase().includes(type.toLowerCase()));
  const pVal  = (type, fallback) => { const p = probe(type); return p ? parseFloat(p.value).toFixed(type==='Temp'?1:2) : fallback; };
  const pHist = (name) => S.sensorHistory[name] || [77.4,77.2,77.3,77.4,77.5,77.3,77.4,77.2,77.3,77.4];

  const tempProbe = probe('Temp');
  const phProbe   = probe('pH') || probe('ph');
  const voltProbe = probe('Volt') || probe('volt');
  const ampsProbe = probe('Amps') || probe('amps');

  const tempVal = tempProbe ? parseFloat(tempProbe.value).toFixed(1) : '77.4';
  const phVal   = phProbe   ? parseFloat(phProbe.value).toFixed(2)   : '8.30';
  const voltVal = voltProbe ? parseFloat(voltProbe.value).toFixed(0) : '117';
  const ampsVal = ampsProbe ? parseFloat(ampsProbe.value).toFixed(1) : '2.9';

  const padHist = (key, fallback) => {
    const h = S.sensorHistory[key];
    if (!h || h.length === 0) return fallback;
    if (h.length === 1) return Array(10).fill(h[0]);
    return h;
  };
  // Prefer ilog history (full day), fall back to rolling poll buffer
  const tempHist = S.probeHistory.Temp.length > 2 ? S.probeHistory.Temp
    : padHist(tempProbe?.name||'Tmp', [76.8,77.0,77.1,77.3,77.4,77.2,77.4,77.5,77.3,77.4]);
  const phHist   = S.probeHistory.pH.length > 2   ? S.probeHistory.pH
    : padHist(phProbe?.name||'pH',    [8.2,8.25,8.3,8.28,8.3,8.32,8.3,8.29,8.31,8.3]);

  // Outlets
  const primaryOutlets = S.outlets.filter(o => o.primary);
  const moreOutlets    = S.outlets.filter(o => !o.primary);

  // Alerts
  const alertsHTML = S.alerts.map((a,i) =>
    `<div style="display:flex;align-items:center;justify-content:space-between">
      <span style="font-size:12px;color:rgba(255,255,255,0.55);font-family:${F}">${a.name}</span>
      ${toggleHTML(a.on, `data-toggle-alert="${i}"`)}
    </div>`
  ).join('');

  // Alarm types
  const alarmsHTML = ALARMS_STATIC.map(a =>
    `<div style="display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:10px;
      background:${a.count>0?a.color+'10':'transparent'};border:1px solid ${a.count>0?a.color+'20':'transparent'}">
      <div style="width:28px;height:28px;border-radius:8px;background:${a.color}18;display:flex;align-items:center;justify-content:center;font-size:12px;flex-shrink:0">${a.icon}</div>
      <div style="flex:1">
        <div style="font-size:11px;font-weight:500;color:rgba(255,255,255,0.7)">${a.name}</div>
        <div style="font-size:10px;color:rgba(255,255,255,0.3)">${a.count} today</div>
      </div>
      ${a.count>0?`<div style="width:20px;height:20px;border-radius:6px;background:${a.color}25;color:${a.color};display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:600">${a.count}</div>`:''}
    </div>`
  ).join('');

  // Log
  const logHTML = LOG_STATIC.map((e,i) =>
    `<div style="display:flex;gap:10px;padding:7px 0;border-bottom:${i<LOG_STATIC.length-1?'1px solid rgba(255,255,255,0.04)':'none'}">
      <div style="width:6px;height:6px;border-radius:50%;margin-top:5px;flex-shrink:0;
        background:${e.type==='warning'?'#f59e0b':'rgba(255,255,255,0.12)'};
        box-shadow:${e.type==='warning'?'0 0 4px rgba(245,158,11,0.4)':'none'}"></div>
      <div style="flex:1"><div style="font-size:11px;color:${e.type==='warning'?'rgba(255,255,255,0.8)':'rgba(255,255,255,0.5)'};line-height:1.3">${e.event}</div></div>
      <span style="font-size:10px;color:rgba(255,255,255,0.2);flex-shrink:0;margin-top:1px">${e.time}</span>
    </div>`
  ).join('');

  // Summary items
  const summaryItems = [
    { l:'Temp Range', v:`${(parseFloat(tempVal)-0.5).toFixed(1)}–${tempVal}°F`, c:'#22c55e' },
    { l:'pH Range',   v:`${(parseFloat(phVal)-0.05).toFixed(2)}–${phVal}`,       c:'#3b82f6' },
    { l:'Feedings',   v:'—',                                                       c:'#f59e0b' },
    { l:'ATO Runtime',v:'—',                                                       c:'#a78bfa' },
    { l:'Kalk Doser', v:'—',                                                       c:'#22d3ee' },
  ].map(s => `<div style="padding:10px;border-radius:10px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.04)">
    <div style="font-size:9px;font-weight:500;color:rgba(255,255,255,0.3);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:4px">${s.l}</div>
    <div style="font-size:12px;font-weight:400;color:${s.c}">${s.v}</div>
  </div>`).join('');

  return `
    <!-- Quick action chips -->
    <div style="display:flex;gap:8px;margin-bottom:20px">
      ${[
        { label:'Feed', icon:'🐠', color:'#f59e0b', key:'feedActive' },
        { label:'Water Change', icon:'💧', color:'#3b82f6', key:'wcActive' },
      ].map(c => `<button data-chip="${c.key}"
        style="background:${S[c.key]?c.color+'15':'rgba(255,255,255,0.03)'};
        border:1px solid ${S[c.key]?c.color+'30':'rgba(255,255,255,0.06)'};
        border-radius:10px;padding:8px 14px;cursor:pointer;display:flex;align-items:center;gap:6px;transition:all 0.2s ease">
        <span style="font-size:13px">${c.icon}</span>
        <span style="font-size:11px;font-weight:500;color:${S[c.key]?c.color:'rgba(255,255,255,0.45)'};font-family:${F}">${c.label}</span>
      </button>`).join('')}
    </div>

    <!-- AI Insight Card -->
    ${aiInsightCardHTML()}

    <!-- Arc Gauges -->
    ${Card(`<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap">
      ${arcGaugeSVG(tempVal, 72, 84, '#22c55e', '°F', 'Temperature', tempHist)}
      ${arcGaugeSVG(phVal, 7.5, 9.0, '#3b82f6', '', 'pH', phHist)}
    </div>`, 'padding:20px 10px 10px;margin-bottom:10px')}

    <!-- Secondary readings -->
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-bottom:10px">
      ${[
        { label:'Voltage', value:voltVal, unit:'V', color:'#f59e0b', icon:'⚡' },
        { label:'Amps',    value:ampsVal, unit:'A', color:'#a78bfa', icon:'🔌' },
        { label:'Feed',    value:'0.0',   unit:'min', color:'#6ee7b7', icon:'🐠' },
      ].map(r => Card(`
        <div style="width:32px;height:32px;border-radius:10px;background:${r.color}18;display:flex;align-items:center;justify-content:center;font-size:14px">${r.icon}</div>
        <div><span style="font-size:22px;font-weight:300">${r.value}</span><span style="font-size:11px;color:rgba(255,255,255,0.3);margin-left:2px">${r.unit}</span></div>
        <span style="font-size:9px;font-weight:500;color:rgba(255,255,255,0.3);text-transform:uppercase;letter-spacing:0.06em">${r.label}</span>
      `, `padding:18px 16px;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center`)).join('')}
    </div>

    <!-- Outlets -->
    ${ST('Outlets')}
    ${Card(`<div style="display:flex;flex-direction:column;gap:5px">
      ${primaryOutlets.map(o => outletRowHTML(o)).join('')}
      <button id="more-toggle" style="display:flex;align-items:center;justify-content:center;gap:6px;padding:9px;
        border-radius:10px;cursor:pointer;background:rgba(255,255,255,0.015);border:1px dashed rgba(255,255,255,0.08);transition:all 0.2s ease">
        <span style="font-size:10px;font-weight:500;color:rgba(255,255,255,0.25);font-family:${F}">
          ${S.moreOpen ? '▲ Hide extras' : `··· ${moreOutlets.length} more outlets`}
        </span>
      </button>
      <div id="more-outlets" style="display:flex;flex-direction:column;gap:5px;${S.moreOpen?'':'display:none'}">
        ${moreOutlets.map(o => outletRowHTML(o, true)).join('')}
      </div>
    </div>`, 'padding:14px;margin-bottom:10px')}

    <!-- Alerts -->
    ${Card(`${ST('Alerts')}<div style="display:flex;flex-direction:column;gap:14px">${alertsHTML}</div>`, 'padding:20px;margin-bottom:10px')}

    <!-- Live Feeds -->
    ${ST('Live Feeds')}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px">
      ${cameraFeedHTML('Display Tank', 'linear-gradient(135deg,#0c2d48 0%,#0a3d62 40%,#104e8b 100%)')}
      ${cameraFeedHTML('Sump', 'linear-gradient(135deg,#1a1a2e 0%,#16213e 40%,#0f3460 100%)')}
    </div>

    <!-- Alarms + Summary -->
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px">
      ${Card(`${ST('Alarm Types')}<div style="display:flex;flex-direction:column;gap:6px">${alarmsHTML}</div>`, 'padding:20px')}
      <div style="display:flex;flex-direction:column;gap:10px">
        ${Card(`${ST('Daily Summary')}<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${summaryItems}</div>`, 'padding:20px')}
        ${kalkGraphHTML()}
        ${Card(`${ST('Event Log')}<div style="display:flex;flex-direction:column;max-height:180px;overflow-y:auto">${logHTML}</div>`, 'padding:20px;flex:1;overflow:hidden')}
      </div>
    </div>`;
}

// ── Programming tab ───────────────────────────────────────────────────────────
// ── AI Insight Card ───────────────────────────────────────────────────────────
function aiInsightCardHTML() {
  if (!S.apiKeySet) return '';  // silently hide if no API key configured

  if (S.aiInsightLoading) {
    return Card(`
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
        ${ST('AI Insight')}
      </div>
      <div style="display:flex;align-items:center;gap:8px;font-size:11px;color:rgba(255,255,255,0.35)">
        <span class="spinner"></span>Analyzing tank data…
      </div>
    `, 'padding:16px 20px;margin-bottom:10px');
  }

  if (S.aiInsightError) {
    return Card(`
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
        ${ST('AI Insight')}
        <button id="ai-refresh-btn" style="font-size:10px;color:rgba(239,68,68,0.7);background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.2);border-radius:6px;padding:4px 10px;cursor:pointer;font-family:${F}">Retry</button>
      </div>
      <div style="font-size:11px;color:rgba(239,68,68,0.6)">${S.aiInsightError}</div>
    `, 'padding:16px 20px;margin-bottom:10px');
  }

  if (!S.aiInsights) {
    return Card(`
      <div style="display:flex;align-items:center;justify-content:space-between">
        ${ST('AI Insight')}
        <button id="ai-refresh-btn" style="font-size:10px;color:rgba(59,130,246,0.7);background:rgba(59,130,246,0.08);border:1px solid rgba(59,130,246,0.2);border-radius:6px;padding:4px 10px;cursor:pointer;font-family:${F}">Analyze</button>
      </div>
      <div style="font-size:11px;color:rgba(255,255,255,0.2);margin-top:8px;font-style:italic">Click Analyze for AI insights about your tank.</div>
    `, 'padding:16px 20px;margin-bottom:10px');
  }

  const age = S.aiInsights.loadedAt ? S.aiInsights.loadedAt.toLocaleTimeString() : '';
  const bullets = S.aiInsights.insights.map(txt =>
    `<div style="display:flex;gap:8px;padding:4px 0">
      <span style="color:#3b82f6;font-size:10px;flex-shrink:0;margin-top:2px">•</span>
      <span style="font-size:12px;color:rgba(255,255,255,0.65);line-height:1.4">${txt}</span>
    </div>`
  ).join('');

  return Card(`
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
      ${ST('AI Insight')}
      <div style="display:flex;align-items:center;gap:8px">
        <span style="font-size:9px;color:rgba(255,255,255,0.2)">${age}</span>
        <button id="ai-refresh-btn" style="font-size:12px;color:rgba(59,130,246,0.5);background:transparent;border:none;cursor:pointer;padding:2px 4px">↻</button>
      </div>
    </div>
    ${bullets}
    <div style="margin-top:12px;text-align:right">
      <button id="ai-chat-btn" style="font-size:11px;font-weight:500;color:#93c5fd;background:rgba(59,130,246,0.1);border:1px solid rgba(59,130,246,0.2);border-radius:8px;padding:6px 14px;cursor:pointer;font-family:${F}">Ask about my reef</button>
    </div>
  `, 'padding:16px 20px;margin-bottom:10px');
}

// ── Chat Panel ────────────────────────────────────────────────────────────────
function chatPanelHTML() {
  const messagesHTML = S.chatMessages.map(m => {
    const isUser = m.role === 'user';
    return `<div style="display:flex;justify-content:${isUser?'flex-end':'flex-start'};margin-bottom:8px">
      <div style="max-width:82%;padding:10px 14px;border-radius:12px;font-size:12px;line-height:1.5;
        background:${isUser?'rgba(59,130,246,0.15)':'rgba(255,255,255,0.04)'};
        border:1px solid ${isUser?'rgba(59,130,246,0.25)':'rgba(255,255,255,0.06)'};
        color:${isUser?'#93c5fd':'rgba(255,255,255,0.75)'}">
        ${m.content.replace(/\n/g,'<br>')}
      </div>
    </div>`;
  }).join('');

  const loadingBubble = S.chatLoading
    ? `<div style="display:flex;align-items:center;gap:6px;font-size:11px;color:rgba(255,255,255,0.3);padding:4px 0"><span class="spinner"></span>Thinking…</div>`
    : '';

  return `<div id="chat-panel" style="position:fixed;bottom:0;right:0;width:min(420px,100vw);height:min(520px,80vh);
    background:#0f1419;border:1px solid rgba(255,255,255,0.08);border-radius:16px 0 0 0;
    display:flex;flex-direction:column;z-index:500;box-shadow:0 -8px 40px rgba(0,0,0,0.5)">
    <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 18px;border-bottom:1px solid rgba(255,255,255,0.06);flex-shrink:0">
      <div style="font-size:13px;font-weight:500;color:rgba(255,255,255,0.8)">Ask about my reef</div>
      <div style="display:flex;gap:8px;align-items:center">
        <button id="chat-clear-btn" style="font-size:10px;color:rgba(255,255,255,0.25);background:transparent;border:none;cursor:pointer;font-family:${F}">Clear</button>
        <button id="chat-close-btn" style="font-size:16px;color:rgba(255,255,255,0.35);background:transparent;border:none;cursor:pointer">✕</button>
      </div>
    </div>
    <div id="chat-messages" style="flex:1;overflow-y:auto;padding:14px 18px;display:flex;flex-direction:column">
      ${messagesHTML}${loadingBubble}
    </div>
    <div style="padding:12px 16px;border-top:1px solid rgba(255,255,255,0.06);display:flex;gap:8px;flex-shrink:0">
      <input id="chat-input" type="text" placeholder="Ask about temp, pH, equipment…"
        style="flex:1;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:10px;padding:9px 12px;font-size:12px;color:#e6e6e6;outline:none;font-family:${F}"
        ${S.chatLoading?'disabled':''}/>
      <button id="chat-send-btn" class="btn btn-secondary" ${S.chatLoading?'disabled':''}
        style="font-size:12px;padding:8px 14px">Send</button>
    </div>
  </div>`;
}

// ── Programming tab (live Apex programs) ──────────────────────────────────────
const APEX_ICONS = [
  'Up/Down Arrows','Left/Right Arrows','Thermometer','Light A','Light B',
  'Sun','Moon','Fan','Spigot','Bars','Outlet','Pump','Filter',
];

function programmingHTML() {
  // Group outputs by type for the sidebar
  const typeOrder = ['outlet', 'dos', 'virtual', 'afs', 'alert'];
  const typeLabels = { outlet:'Physical Outlets', dos:'Dosers', virtual:'Virtual Outlets', afs:'Auto Feeder', alert:'Alerts' };

  // Merge live allOutputs with known virtual slots (Cntl_A1–A8)
  const knownVirtual = ['Cntl_A1','Cntl_A2','Cntl_A3','Cntl_A4','Cntl_A5','Cntl_A6','Cntl_A7','Cntl_A8'];
  const allOutputsWithVirtual = [...S.allOutputs];
  for (const did of knownVirtual) {
    if (!allOutputsWithVirtual.find(o => o.did === did)) {
      allOutputsWithVirtual.push({ did, name: did, type: 'virtual', state: 'OFF', _empty: true });
    }
  }

  const grouped = {};
  for (const o of allOutputsWithVirtual) {
    const t = typeOrder.includes(o.type) ? o.type : 'outlet';
    if (!grouped[t]) grouped[t] = [];
    grouped[t].push(o);
  }

  const stateDot = (state) => {
    const raw = (state||'').toUpperCase();
    const running = raw === 'AON' || raw === 'MON' || raw === 'TON';
    const manOff  = raw === 'MOF';
    const color = running ? '#22c55e' : manOff ? '#ef4444' : 'rgba(255,255,255,0.2)';
    return `<div style="width:6px;height:6px;border-radius:50%;background:${color};flex-shrink:0"></div>`;
  };

  const typeColors = { outlet:'#3b82f6', dos:'#22d3ee', virtual:'#a78bfa', afs:'#f59e0b', alert:'#ef4444' };

  const sidebar = S.allOutputs.length === 0
    ? `<div style="font-size:11px;color:rgba(255,255,255,0.25);padding:12px">Loading outputs…<span class="spinner" style="margin-left:8px"></span></div>`
    : typeOrder.filter(t => grouped[t]).map(t =>
        `<div style="margin-bottom:8px">
          <div style="font-size:8px;font-weight:700;color:rgba(255,255,255,0.25);text-transform:uppercase;letter-spacing:0.08em;padding:4px 8px">${typeLabels[t]||t}</div>
          ${grouped[t].map(o => {
            const active = S.selectedDid === o.did;
            const isEmpty = !!o._empty;
            return `<button data-prog-did="${o.did}" style="width:100%;text-align:left;display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:8px;cursor:pointer;
              background:${active?'rgba(167,139,250,0.12)':'transparent'};
              border:1px solid ${active?'rgba(167,139,250,0.25)':isEmpty?'rgba(255,255,255,0.04) dashed':'transparent'};
              transition:all 0.15s ease;margin-bottom:2px;opacity:${isEmpty?0.45:1}">
              ${isEmpty ? `<div style="width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,0.12);flex-shrink:0"></div>` : stateDot(o.state)}
              <span style="font-size:11px;color:${active?'#c4b5fd':isEmpty?'rgba(255,255,255,0.3)':'rgba(255,255,255,0.5)'};font-family:${F};flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${isEmpty?o.did+' (empty)':o.name}</span>
            </button>`;
          }).join('')}
        </div>`
      ).join('');

  // Right panel — program editor
  const prog = S.selectedDid ? S.livePrograms[S.selectedDid] : null;
  const selOutput = S.allOutputs.find(o => o.did === S.selectedDid);

  let rightPanel = '';
  if (!S.selectedDid) {
    rightPanel = `<div style="font-size:12px;color:rgba(255,255,255,0.2);text-align:center;padding:40px 20px">Select an output to view and edit its program</div>`;
  } else if (prog === undefined) {
    rightPanel = `<div style="font-size:11px;color:rgba(255,255,255,0.3);padding:20px;display:flex;align-items:center;gap:8px"><span class="spinner"></span>Loading program…</div>`;
  } else {
    const saveMsg = S.progSaveMsg
      ? `<div style="font-size:11px;padding:8px 10px;border-radius:6px;margin-top:8px;
          background:${S.progSaveMsg.ok?'rgba(34,197,94,0.1)':'rgba(239,68,68,0.1)'};
          border:1px solid ${S.progSaveMsg.ok?'rgba(34,197,94,0.25)':'rgba(239,68,68,0.25)'};
          color:${S.progSaveMsg.ok?'#86efac':'#fca5a5'}">${S.progSaveMsg.text}</div>`
      : '';

    const currentOconf = S.liveOconf[S.selectedDid] || {};
    const iconOptions = APEX_ICONS.map(ic =>
      `<option value="${ic}" ${currentOconf.icon === ic ? 'selected' : ''}>${ic}</option>`
    ).join('');

    rightPanel = `
      <div style="display:grid;grid-template-columns:1fr auto;gap:8px;margin-bottom:12px;align-items:end">
        <div>
          <label style="display:block;font-size:9px;font-weight:700;color:rgba(255,255,255,0.3);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px">Name</label>
          <input id="prog-name" type="text" value="${currentOconf.name || selOutput?.name || ''}"
            style="width:100%;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:6px;
            padding:6px 8px;font-size:12px;color:#e6e6e6;outline:none;font-family:${F}"/>
        </div>
        <div>
          <label style="display:block;font-size:9px;font-weight:700;color:rgba(255,255,255,0.3);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px">Icon</label>
          <select id="prog-icon" style="background:#0f1419;border:1px solid rgba(255,255,255,0.08);border-radius:6px;
            padding:6px 8px;font-size:11px;color:#e6e6e6;outline:none;font-family:${F}">
            ${iconOptions}
          </select>
        </div>
      </div>
      <div style="font-size:9px;font-weight:700;color:rgba(255,255,255,0.3);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px">Program</div>
      <textarea id="prog-editor" rows="12"
        style="width:100%;background:rgba(0,0,0,0.3);border:1px solid rgba(255,255,255,0.08);border-radius:8px;
        padding:12px;font-family:${M};font-size:11px;line-height:1.7;color:rgba(255,255,255,0.75);
        resize:vertical;outline:none">${prog||''}</textarea>
      ${saveMsg}
      <div style="display:flex;gap:8px;margin-top:8px">
        <button id="prog-save-btn" class="btn btn-primary" ${S.progSaving?'disabled':''}
          style="font-size:11px;padding:8px 18px">
          ${S.progSaving?'Saving…':'Save to Apex'}
        </button>
        <div style="font-size:10px;color:rgba(255,255,255,0.2);align-self:center">Changes go live immediately in Apex Fusion</div>
      </div>`;
  }

  const refRows = REF_PATTERNS.map(r =>
    `<div style="margin-bottom:8px">
      <div style="font-size:10px;font-weight:500;color:rgba(255,255,255,0.5);margin-bottom:4px">${r.t}</div>
      <div style="background:rgba(0,0,0,0.2);border-radius:6px;padding:4px 8px;font-family:${M};font-size:9px;line-height:1.6">
        ${r.c.split('\n').map(l => codeHL(l)).join('')}
      </div>
    </div>`
  ).join('');

  return `<div style="display:flex;flex-direction:column;gap:10px">
    <div style="display:grid;grid-template-columns:200px 1fr;gap:10px">
      <!-- Sidebar -->
      <div style="background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.05);border-radius:12px;padding:8px;max-height:500px;overflow-y:auto">
        ${sidebar}
      </div>
      <!-- Editor -->
      ${Card(rightPanel, 'padding:16px;min-height:200px')}
    </div>

    <button id="ref-toggle" style="display:flex;align-items:center;justify-content:center;gap:6px;padding:8px;
      border-radius:8px;cursor:pointer;background:rgba(255,255,255,0.015);border:1px dashed rgba(255,255,255,0.06);
      color:rgba(255,255,255,0.2);font-size:10px;font-family:${F}">
      📖 Reference &amp; Patterns ${S.refOpen?'▲':'▼'}
    </button>
    ${S.refOpen ? Card(refRows, 'padding:12px') : ''}
  </div>`;
}

// ── Water Quality tab ─────────────────────────────────────────────────────────
const WQ_PARAMS = ['pH','Alkalinity','Calcium','Magnesium','Nitrate','Phosphate','Potassium','Salinity','Silicate','Iodine'];

function waterQualityHTML() {
  const subTab = (id, label) => {
    const a = S.wqTab === id;
    return `<button data-wq-tab="${id}" style="padding:6px 14px;border-radius:7px;cursor:pointer;font-size:11px;font-weight:600;font-family:${F};
      background:${a?'rgba(34,211,238,0.12)':'rgba(255,255,255,0.03)'};
      border:1px solid ${a?'rgba(34,211,238,0.25)':'rgba(255,255,255,0.06)'};
      color:${a?'#22d3ee':'rgba(255,255,255,0.35)'}">${label}</button>`;
  };

  const tabs = `<div style="display:flex;gap:4px;margin-bottom:14px;flex-wrap:wrap">
    ${subTab('log','Log')}${subTab('charts','Charts')}${subTab('add','Add Entry')}${subTab('icp-import','Import ICP')}${subTab('compare','Compare ICP vs Manual')}
  </div>`;

  const WQ_CHART_PARAMS = [
    { key:'Alkalinity', label:'Alkalinity', unit:'dKH',  color:'#3b82f6', refs:[{v:8,l:'low'},{v:12,l:'high'}] },
    { key:'Calcium',    label:'Calcium',    unit:'ppm',  color:'#22d3ee', refs:[{v:380,l:'low'},{v:450,l:'high'}] },
    { key:'Magnesium',  label:'Magnesium',  unit:'ppm',  color:'#a78bfa', refs:[{v:1250,l:'low'},{v:1350,l:'high'}] },
    { key:'Nitrate',    label:'Nitrate',    unit:'ppm',  color:'#f97316', refs:[{v:0,l:''},{v:10,l:'ideal max'}] },
    { key:'Phosphate',  label:'Phosphate',  unit:'ppm',  color:'#f59e0b', refs:[{v:0,l:''},{v:0.1,l:'ideal max'}] },
    { key:'Salinity',   label:'Salinity',   unit:'SG',   color:'#22c55e', refs:[{v:1.024,l:'low'},{v:1.026,l:'high'}] },
    { key:'Potassium',  label:'Potassium',  unit:'ppm',  color:'#e879f9', refs:[] },
  ];

  // ── LOG VIEW ──
  if (S.wqTab === 'log') {
    if (S.wqRecords.length === 0) {
      return tabs + Card(`<div style="font-size:12px;color:rgba(255,255,255,0.25);text-align:center;padding:30px">No test results yet. Click Add Entry to get started.</div>`, 'padding:20px');
    }
    const rows = S.wqRecords.map(r => {
      const isICP = r.type === 'icp';
      const params = Object.entries(r.params).map(([k,v]) =>
        `<span style="font-size:10px;background:rgba(255,255,255,0.04);border-radius:4px;padding:2px 6px;color:rgba(255,255,255,0.5)">${k}: <b style="color:rgba(255,255,255,0.75)">${v}</b></span>`
      ).join(' ');
      return `<div style="padding:10px 14px;border-radius:10px;margin-bottom:6px;
        background:${isICP?'rgba(34,211,238,0.04)':'rgba(255,255,255,0.02)'};
        border:1px solid ${isICP?'rgba(34,211,238,0.12)':'rgba(255,255,255,0.05)'}">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">
          <div style="display:flex;align-items:center;gap:8px">
            <span style="font-size:11px;font-weight:600;color:rgba(255,255,255,0.7)">${r.date}</span>
            <span style="font-size:9px;font-weight:700;padding:2px 6px;border-radius:4px;
              background:${isICP?'rgba(34,211,238,0.15)':'rgba(255,255,255,0.06)'};
              color:${isICP?'#22d3ee':'rgba(255,255,255,0.4)'}">${isICP?'ICP':'Manual'}</span>
            ${r.source?`<span style="font-size:10px;color:rgba(255,255,255,0.3)">${r.source}</span>`:''}
          </div>
          <button data-wq-delete="${r.id}" style="font-size:10px;color:rgba(239,68,68,0.4);background:transparent;border:none;cursor:pointer">✕</button>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:4px">${params}</div>
        ${r.notes?`<div style="font-size:10px;color:rgba(255,255,255,0.3);margin-top:6px;font-style:italic">${r.notes}</div>`:''}
      </div>`;
    }).join('');
    return tabs + `<div style="max-height:540px;overflow-y:auto">${rows}</div>`;
  }

  // ── CHARTS VIEW ──
  if (S.wqTab === 'charts') {
    if (S.wqRecords.length === 0) {
      return tabs + Card(`<div style="font-size:12px;color:rgba(255,255,255,0.25);text-align:center;padding:30px">No data yet. Add entries first.</div>`, 'padding:20px');
    }
    const chartCards = WQ_CHART_PARAMS.map(cp => {
      const pts = S.wqRecords
        .filter(r => r.params[cp.key] != null)
        .filter(r => cp.key === 'Salinity' ? parseFloat(r.params[cp.key]) < 2 : true)
        .map(r => ({ x: r.date, y: parseFloat(r.params[cp.key]) }))
        .sort((a,b) => a.x < b.x ? -1 : 1);
      if (pts.length < 2) return '';
      const latest = pts[pts.length-1].y;
      const first  = pts[0].y;
      const trend  = latest - first;
      const trendColor = Math.abs(trend) < 0.001 ? 'rgba(255,255,255,0.3)' : trend > 0 ? '#22c55e' : '#ef4444';
      const trendArrow = Math.abs(trend) < 0.001 ? '→' : trend > 0 ? '↑' : '↓';
      return `<div style="background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.05);border-radius:12px;padding:14px;margin-bottom:10px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
          <div>
            <div style="font-size:13px;font-weight:600;color:rgba(255,255,255,0.8)">${cp.label}</div>
            <div style="font-size:10px;color:rgba(255,255,255,0.3);margin-top:1px">${cp.unit} · ${pts.length} readings</div>
          </div>
          <div style="text-align:right">
            <div style="font-size:18px;font-weight:700;color:${cp.color};font-family:${M}">${latest}</div>
            <div style="font-size:10px;color:${trendColor}">${trendArrow} ${Math.abs(trend).toFixed(cp.key==='Salinity'?4:1)} since first</div>
          </div>
        </div>
        <canvas id="wqchart_${cp.key}" height="100" style="width:100%"
          data-pts='${JSON.stringify(pts)}' data-color="${cp.color}"
          data-refs='${JSON.stringify(cp.refs)}'></canvas>
      </div>`;
    }).filter(Boolean).join('');
    return tabs + (chartCards || Card(`<div style="font-size:12px;color:rgba(255,255,255,0.25);text-align:center;padding:30px">No parameters with enough data to chart.</div>`, 'padding:20px'));
  }

  // ── ADD VIEW ──
  if (S.wqTab === 'add') {
    const paramInputs = WQ_PARAMS.map(p =>
      `<div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
        <label style="font-size:11px;color:rgba(255,255,255,0.5);width:90px;flex-shrink:0">${p}</label>
        <input type="number" step="0.01" data-wq-param="${p}" placeholder="—"
          style="flex:1;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:6px;
          padding:5px 8px;font-size:11px;color:#e6e6e6;outline:none;font-family:${F}"/>
      </div>`
    ).join('');

    const errMsg = S.wqAddError ? `<div style="font-size:11px;color:#fca5a5;padding:8px 10px;background:rgba(239,68,68,0.1);border-radius:6px;margin-top:8px">${S.wqAddError}</div>` : '';

    return tabs + Card(`
      <form id="wq-add-form">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px">
          <div>
            <label style="display:block;font-size:10px;font-weight:600;color:rgba(255,255,255,0.4);margin-bottom:4px">Date</label>
            <input type="date" id="wq-date" value="${S.wqForm.date}"
              style="width:100%;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:6px;padding:7px 8px;font-size:11px;color:#e6e6e6;outline:none;font-family:${F}"/>
          </div>
          <div>
            <label style="display:block;font-size:10px;font-weight:600;color:rgba(255,255,255,0.4);margin-bottom:4px">Type</label>
            <select id="wq-type" style="width:100%;background:#0f1419;border:1px solid rgba(255,255,255,0.08);border-radius:6px;padding:7px 8px;font-size:11px;color:#e6e6e6;outline:none;font-family:${F}">
              <option value="manual" ${S.wqForm.type==='manual'?'selected':''}>Manual Test</option>
              <option value="icp" ${S.wqForm.type==='icp'?'selected':''}>ICP Analysis</option>
            </select>
          </div>
        </div>
        <div style="margin-bottom:12px">
          <label style="display:block;font-size:10px;font-weight:600;color:rgba(255,255,255,0.4);margin-bottom:4px">Source / Lab / Kit</label>
          <input type="text" id="wq-source" value="${S.wqForm.source||''}" placeholder="e.g. Salifert, ATI, Triton…"
            style="width:100%;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:6px;padding:7px 8px;font-size:11px;color:#e6e6e6;outline:none;font-family:${F}"/>
        </div>
        <div style="margin-bottom:12px">${paramInputs}</div>
        <div style="margin-bottom:12px">
          <label style="display:block;font-size:10px;font-weight:600;color:rgba(255,255,255,0.4);margin-bottom:4px">Notes</label>
          <textarea id="wq-notes" rows="2" placeholder="Optional notes…"
            style="width:100%;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:6px;padding:7px 8px;font-size:11px;color:#e6e6e6;outline:none;font-family:${F};resize:vertical">${S.wqForm.notes||''}</textarea>
        </div>
        ${errMsg}
        <button type="submit" class="btn btn-primary" style="font-size:12px;padding:9px 20px;margin-top:4px">Save Entry</button>
      </form>
    `, 'padding:16px');
  }

  // ── ICP IMPORT VIEW ──
  if (S.wqTab === 'icp-import') {
    return tabs + Card(`
      <div style="margin-bottom:18px">
        <div style="font-size:13px;font-weight:600;color:rgba(255,255,255,0.8);margin-bottom:4px">Import ICP Results</div>
        <div style="font-size:11px;color:rgba(255,255,255,0.3);line-height:1.6">
          Paste a link to your ICP report (ATI, Triton, ICP-OES, etc.) or upload a screenshot/PDF.
          AI parsing will extract all parameter values automatically.
        </div>
      </div>

      <!-- URL import -->
      <div style="margin-bottom:16px">
        <label style="display:block;font-size:10px;font-weight:700;color:rgba(255,255,255,0.4);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:6px">Report URL</label>
        <div style="display:flex;gap:8px">
          <input id="icp-url" type="url" placeholder="https://your-icp-lab.com/report/…"
            style="flex:1;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:8px;
            padding:9px 12px;font-size:12px;color:#e6e6e6;outline:none;font-family:${F}"/>
          <button id="icp-parse-url-btn" class="btn btn-secondary" disabled
            style="font-size:11px;white-space:nowrap;opacity:0.45;cursor:not-allowed"
            title="AI parsing — coming in next release">Parse URL</button>
        </div>
      </div>

      <!-- Image / PDF upload -->
      <div style="margin-bottom:20px">
        <label style="display:block;font-size:10px;font-weight:700;color:rgba(255,255,255,0.4);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:6px">Upload Report Image or PDF</label>
        <label id="icp-upload-label" style="display:flex;flex-direction:column;align-items:center;justify-content:center;
          gap:8px;padding:28px;border:1px dashed rgba(255,255,255,0.1);border-radius:10px;cursor:pointer;
          background:rgba(255,255,255,0.015);transition:border-color 0.15s"
          onmouseover="this.style.borderColor='rgba(255,255,255,0.2)'" onmouseout="this.style.borderColor='rgba(255,255,255,0.1)'">
          <input type="file" id="icp-file" accept="image/*,.pdf" style="display:none"/>
          <div style="font-size:22px">📄</div>
          <div style="font-size:11px;color:rgba(255,255,255,0.35)">Click to choose file or drag & drop</div>
          <div style="font-size:10px;color:rgba(255,255,255,0.2)">PNG, JPG, PDF — ATI, Triton, ICP-OES formats</div>
        </label>
        <div id="icp-file-name" style="font-size:10px;color:rgba(34,211,238,0.6);margin-top:6px;min-height:14px"></div>
      </div>

      <!-- Coming soon banner -->
      <div style="padding:14px 16px;border-radius:10px;background:rgba(168,85,247,0.06);border:1px solid rgba(168,85,247,0.15);margin-bottom:16px;display:flex;align-items:center;gap:12px">
        <div style="font-size:18px">🤖</div>
        <div>
          <div style="font-size:11px;font-weight:600;color:rgba(168,85,247,0.8);margin-bottom:2px">AI Parsing — Next Release</div>
          <div style="font-size:10px;color:rgba(255,255,255,0.3);line-height:1.5">
            Claude will read your ICP report image or URL and extract all parameter values automatically,
            including lab-specific unit conversions. Enter your Anthropic API key in Settings to unlock.
          </div>
        </div>
      </div>

      <!-- Manual fallback -->
      <div style="border-top:1px solid rgba(255,255,255,0.05);padding-top:14px">
        <div style="font-size:10px;color:rgba(255,255,255,0.3);margin-bottom:8px">In the meantime, add your ICP results manually:</div>
        <button data-wq-tab="add" class="btn btn-secondary" style="font-size:11px"
          onclick="S.wqForm={...S.wqForm,type:'icp'}">Add ICP Entry Manually →</button>
      </div>
    `, 'padding:20px');
  }

  // ── COMPARE VIEW ──
  if (S.wqTab === 'compare') {
    if (S.wqCompare.length === 0) {
      return tabs + Card(`<div style="font-size:12px;color:rgba(255,255,255,0.25);text-align:center;padding:30px">
        No overlapping dates found. Add both a Manual and ICP entry for the same date to compare.
      </div>`, 'padding:20px');
    }
    const compareHTML = S.wqCompare.map(c => {
      const paramRows = c.params.map(p => {
        const errColor = p.errorPct === null ? 'rgba(255,255,255,0.2)'
          : p.errorPct < 5  ? '#22c55e'
          : p.errorPct < 15 ? '#f59e0b'
          : '#ef4444';
        return `<tr>
          <td style="padding:5px 8px;font-size:11px;color:rgba(255,255,255,0.5)">${p.param}</td>
          <td style="padding:5px 8px;font-size:11px;color:rgba(255,255,255,0.7);text-align:center">${p.manual??'—'}</td>
          <td style="padding:5px 8px;font-size:11px;color:rgba(255,255,255,0.7);text-align:center">${p.icp??'—'}</td>
          <td style="padding:5px 8px;font-size:11px;color:${errColor};text-align:center;font-weight:600">
            ${p.errorPct !== null ? p.errorPct+'%' : '—'}
          </td>
        </tr>`;
      }).join('');
      return `<div style="margin-bottom:12px">
        <div style="font-size:12px;font-weight:600;color:rgba(255,255,255,0.6);margin-bottom:6px">${c.date} — ${c.manualSource||'Manual'} vs ${c.icpSource||'ICP'}</div>
        <table style="width:100%;border-collapse:collapse">
          <thead>
            <tr style="border-bottom:1px solid rgba(255,255,255,0.06)">
              <th style="padding:5px 8px;font-size:9px;text-transform:uppercase;color:rgba(255,255,255,0.3);text-align:left">Param</th>
              <th style="padding:5px 8px;font-size:9px;text-transform:uppercase;color:rgba(255,255,255,0.3);text-align:center">Manual</th>
              <th style="padding:5px 8px;font-size:9px;text-transform:uppercase;color:rgba(34,211,238,0.5);text-align:center">ICP</th>
              <th style="padding:5px 8px;font-size:9px;text-transform:uppercase;color:rgba(255,255,255,0.3);text-align:center">Error%</th>
            </tr>
          </thead>
          <tbody>${paramRows}</tbody>
        </table>
        <div style="font-size:9px;color:rgba(255,255,255,0.2);margin-top:4px">Color: <span style="color:#22c55e">&lt;5%</span> · <span style="color:#f59e0b">5–15%</span> · <span style="color:#ef4444">&gt;15%</span></div>
      </div>`;
    }).join('');
    return tabs + Card(compareHTML, 'padding:16px');
  }

  return tabs;
}

// ── Jebao tab ─────────────────────────────────────────────────────────────────
const JEBAO_TYPE_ICONS = { wavemaker:'🌊', returnpump:'🔄', doser:'💧', light:'💡', unknown:'🔌' };

function jebaoControlHTML(dev, c) {
  const busy = S.jebaoBusy[dev.id];
  const dis  = (!dev.connected || busy) ? 'opacity:0.4;pointer-events:none' : '';
  const lab  = `<div style="font-size:11px;font-weight:600;color:rgba(255,255,255,0.45);margin-bottom:6px">${c.label}</div>`;

  if (c.kind === 'switch') {
    const on = c.value === true;
    return `<div style="${dis}">${lab}
      <button data-jebao-switch="${dev.id}" data-jebao-attr="${c.name}" data-jebao-next="${on ? 0 : 1}"
        style="width:44px;height:24px;border-radius:12px;border:none;cursor:pointer;position:relative;
        background:${on ? '#22c55e' : 'rgba(255,255,255,0.12)'};transition:background 0.2s">
        <span style="position:absolute;top:3px;${on ? 'right:3px' : 'left:3px'};width:18px;height:18px;
          border-radius:50%;background:#fff"></span>
      </button></div>`;
  }
  if (c.kind === 'select') {
    const opts = (c.options || []).map(o =>
      `<option value="${o.value}" ${o.value === c.value ? 'selected' : ''}>${o.label}</option>`).join('');
    return `<div style="${dis}">${lab}
      <select data-jebao-select="${dev.id}" data-jebao-attr="${c.name}" class="form-input"
        style="padding:6px 10px;font-size:12px">${opts}</select></div>`;
  }
  if (c.kind === 'number') {
    const val = c.value === null ? '' : c.value;
    return `<div style="${dis}">${lab}
      <div style="display:flex;align-items:center;gap:10px">
        <input type="range" data-jebao-range="${dev.id}" data-jebao-attr="${c.name}"
          min="${c.min}" max="${c.max}" value="${val === '' ? c.min : val}" style="flex:1;accent-color:#3b82f6"/>
        <span data-jebao-range-val style="font-family:${M};font-size:12px;min-width:28px;text-align:right">${val === '' ? '—' : val}</span>
      </div></div>`;
  }
  return '';
}

function jebaoDeviceCardHTML(dev) {
  const icon = JEBAO_TYPE_ICONS[dev.deviceType] || '🔌';
  const dot = dev.connected
    ? `<span style="width:6px;height:6px;border-radius:50%;background:#22c55e;display:inline-block;box-shadow:0 0 6px rgba(34,197,94,0.5)"></span><span style="font-size:10px;color:rgba(255,255,255,0.35)">Connected</span>`
    : `<span style="width:6px;height:6px;border-radius:50%;background:#ef4444;display:inline-block"></span><span style="font-size:10px;color:rgba(255,255,255,0.35)" title="${dev.lastError || ''}">Offline</span>`;

  const activeFaults = dev.faults.filter(f => f.active);
  const faultsHTML = activeFaults.length
    ? `<div style="margin-top:12px;padding:8px 12px;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.25);border-radius:8px;font-size:11px;color:#ef4444">
        ⚠️ ${activeFaults.map(f => f.label).join(' · ')}</div>`
    : '';

  const controlsHTML = dev.controls.length
    ? `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px;margin-top:14px">
        ${dev.controls.map(c => jebaoControlHTML(dev, c)).join('')}</div>`
    : `<div style="margin-top:12px;font-size:12px;color:rgba(255,255,255,0.3)">No controls available</div>`;

  return Card(`
    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
      <div style="display:flex;align-items:center;gap:10px">
        <span style="font-size:20px">${icon}</span>
        <div>
          <div style="font-size:14px;font-weight:600">${dev.name}</div>
          <div style="font-size:10px;color:rgba(255,255,255,0.3)">${dev.deviceTypeLabel} · ${dev.ip}</div>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:6px">
        ${dot}
        <button data-jebao-remove="${dev.id}" title="Remove device"
          style="background:none;border:none;color:rgba(255,255,255,0.25);cursor:pointer;font-size:14px;padding:4px">✕</button>
      </div>
    </div>
    ${faultsHTML}
    ${controlsHTML}
  `, 'padding:18px;margin-bottom:12px');
}

function jebaoHTML() {
  const deviceCards = S.jebaoDevices.length
    ? S.jebaoDevices.map(jebaoDeviceCardHTML).join('')
    : Card(`<div style="text-align:center;padding:12px 0;color:rgba(255,255,255,0.35);font-size:13px">
        No Jebao devices added yet.<br/>
        <span style="font-size:11px">Devices must be set up in the Jebao Aqua app first and on the same network.</span>
      </div>`, 'padding:20px;margin-bottom:12px');

  let discoverHTML = '';
  if (S.jebaoDiscovered !== null) {
    const rows = S.jebaoDiscovered.length ? S.jebaoDiscovered.map(d => {
      let action;
      if (d.alreadyAdded)   action = `<span style="font-size:11px;color:rgba(255,255,255,0.3)">Added</span>`;
      else if (!d.supported) action = `<span style="font-size:11px;color:#f59e0b" title="Unknown product key — report it to the jebao_aqua-homeassistant project">Unsupported</span>`;
      else action = `<button class="btn btn-primary" style="padding:4px 12px;font-size:11px"
        data-jebao-add-ip="${d.ip}" data-jebao-add-pk="${d.productKey}" data-jebao-add-uid="${d.uidAscii || d.uid || ''}">Add</button>`;
      return `<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.05)">
        <div>
          <div style="font-size:12px;font-weight:600">${d.ip}</div>
          <div style="font-size:10px;color:rgba(255,255,255,0.3);font-family:${M}">${d.productKey}${d.firmware ? ' · fw ' + d.firmware : ''}</div>
          ${d.mac ? `<div style="font-size:9px;color:rgba(255,255,255,0.2);font-family:${M}">${d.mac}</div>` : ''}
        </div>${action}</div>`;
    }).join('')
    : `<div style="font-size:12px;color:rgba(255,255,255,0.35);padding:8px 0">No devices answered the scan. Make sure they're powered and on Wi-Fi — then add one directly by IP below (find it in your router's client list).</div>`;
    discoverHTML = `<div style="margin-top:12px">${rows}</div>`;
  }

  return `
    ${deviceCards}
    ${Card(`
      <div style="display:flex;align-items:center;justify-content:space-between">
        <div>
          <div style="font-size:13px;font-weight:600">Find devices</div>
          <div style="font-size:11px;color:rgba(255,255,255,0.3)">Broadcast + subnet sweep on this network</div>
        </div>
        <button id="jebao-discover-btn" class="btn btn-secondary" ${S.jebaoDiscovering ? 'disabled' : ''}>
          ${S.jebaoDiscovering ? 'Scanning…' : 'Scan Network'}</button>
      </div>
      ${discoverHTML}
      <div style="margin-top:14px;padding-top:12px;border-top:1px solid rgba(255,255,255,0.06)">
        <div style="font-size:12px;font-weight:600;margin-bottom:2px">Add by IP</div>
        <div style="font-size:11px;color:rgba(255,255,255,0.3);margin-bottom:8px">
          For a pump or doser the scan can't see — client isolation, a guest SSID, or a separate VLAN.</div>
        <div style="display:flex;gap:8px">
          <input data-jebao-ip-input class="form-input" style="flex:1;font-family:${M};font-size:12px"
            placeholder="192.168.1.42" value="${S.jebaoAddIp}" ${S.jebaoAddingIp ? 'disabled' : ''}/>
          <button id="jebao-add-ip-btn" class="btn btn-primary" style="font-size:12px" ${S.jebaoAddingIp ? 'disabled' : ''}>
            ${S.jebaoAddingIp ? 'Probing…' : 'Add'}</button>
        </div>
      </div>
      ${S.jebaoNotice ? `<div style="margin-top:10px;font-size:12px;color:#22d3ee">${S.jebaoNotice}</div>` : ''}
      ${S.jebaoError ? `<div style="margin-top:10px;font-size:12px;color:#ef4444">${S.jebaoError}</div>` : ''}
    `, 'padding:18px')}
    <div style="font-size:9px;color:rgba(255,255,255,0.2);margin-top:8px;text-align:center">
      Local Gizwits LAN control · protocol from
      <a href="https://github.com/chrisc123/jebao_aqua-homeassistant" target="_blank" style="color:rgba(255,255,255,0.3)">jebao_aqua-homeassistant</a> (MIT)
    </div>`;
}

// ── Settings tab ──────────────────────────────────────────────────────────────
function settingsHTML() {
  return `<div style="max-width:480px">
    ${Card(`
      <h2 style="font-size:15px;font-weight:600;margin-bottom:16px">Connection Settings</h2>
      <form id="settings-form">
        <div style="margin-bottom:16px">
          <label style="display:block;font-size:12px;font-weight:600;color:rgba(255,255,255,0.45);margin-bottom:6px">Apex IP Address</label>
          <input class="form-input" type="text" id="apex-ip" placeholder="192.168.1.100"/>
        </div>
        <div style="margin-bottom:16px">
          <label style="display:block;font-size:12px;font-weight:600;color:rgba(255,255,255,0.45);margin-bottom:6px">Username</label>
          <input class="form-input" type="text" id="apex-username" placeholder="admin"/>
        </div>
        <div style="margin-bottom:16px">
          <label style="display:block;font-size:12px;font-weight:600;color:rgba(255,255,255,0.45);margin-bottom:6px">Password</label>
          <input class="form-input" type="password" id="apex-password" placeholder="Leave blank to keep existing"/>
        </div>
        <div style="margin-bottom:16px">
          <label style="display:block;font-size:12px;font-weight:600;color:rgba(255,255,255,0.45);margin-bottom:6px">Anthropic API Key ${S.apiKeySet?'<span style="font-size:10px;color:#22c55e;font-weight:400">● set</span>':'<span style="font-size:10px;color:rgba(255,255,255,0.25);font-weight:400">● not set</span>'}</label>
          <input class="form-input" type="password" id="anthropic-api-key" placeholder="${S.apiKeySet?'Leave blank to keep existing':'sk-ant-…'}"/>
        </div>
        <div style="display:flex;gap:10px;margin-top:20px;flex-wrap:wrap">
          <button type="submit" class="btn btn-primary">Save Settings</button>
          <button type="button" id="test-btn" class="btn btn-secondary">Test Connection</button>
        </div>
      </form>
      <div id="test-result" class="hidden" style="margin-top:16px;padding:12px 14px;border-radius:8px;font-size:13px"></div>
    `, 'padding:24px')}
  </div>`;
}

// ── Full app render ───────────────────────────────────────────────────────────
function render() {
  const tabs = [
    { id:'dashboard',     label:'Dashboard',     icon:'📊' },
    { id:'programming',   label:'Programming',   icon:'⚙️' },
    { id:'jebao',         label:'Jebao',         icon:'🌊' },
    { id:'waterquality',  label:'Water Quality',  icon:'🧪' },
    { id:'settings',      label:'Settings',      icon:'🔧' },
  ];

  const connDot = S.connected
    ? `<div style="width:6px;height:6px;border-radius:50%;background:#22c55e;box-shadow:0 0 6px rgba(34,197,94,0.5)"></div>
       <span style="font-size:11px;color:rgba(255,255,255,0.3)">${S.systemName || 'Connected'}</span>`
    : `<div style="width:6px;height:6px;border-radius:50%;background:#ef4444"></div>
       <span style="font-size:11px;color:rgba(255,255,255,0.3)">Disconnected</span>`;

  const tabsHTML = tabs.map(t => {
    const a = S.tab === t.id;
    return `<button data-tab="${t.id}" style="padding:8px 16px;border-radius:8px;cursor:pointer;
      display:flex;align-items:center;gap:6px;font-size:11px;font-weight:600;font-family:${F};
      background:${a?'rgba(59,130,246,0.12)':'transparent'};
      border:1px solid ${a?'rgba(59,130,246,0.25)':'transparent'};
      color:${a?'#3b82f6':'rgba(255,255,255,0.35)'};transition:all 0.2s ease">
      <span style="font-size:13px">${t.icon}</span>${t.label}
    </button>`;
  }).join('');

  let content = '';
  if (S.tab === 'dashboard')    content = dashboardHTML();
  if (S.tab === 'programming')  content = programmingHTML();
  if (S.tab === 'jebao')        content = jebaoHTML();
  if (S.tab === 'waterquality') content = waterQualityHTML();
  if (S.tab === 'settings')     content = settingsHTML();

  document.getElementById('root').innerHTML = `
    <div style="min-height:100vh;background:#0a0e14;color:#fff;font-family:${F};padding:28px 20px">
      <div style="max-width:680px;margin:0 auto">

        <!-- Header -->
        <div style="margin-bottom:16px">
          <div style="font-size:10px;font-weight:500;color:rgba(255,255,255,0.25);text-transform:uppercase;letter-spacing:0.12em;margin-bottom:4px">Neptune Apex</div>
          <div style="display:flex;align-items:center;justify-content:space-between">
            <h1 style="font-size:22px;font-weight:300;margin:0">Reef Dashboard</h1>
            <div style="display:flex;align-items:center;gap:8px">${connDot}</div>
          </div>
        </div>

        <!-- Tabs -->
        <div style="display:flex;gap:4px;margin-bottom:16px;border-bottom:1px solid rgba(255,255,255,0.05);padding-bottom:12px">
          ${tabsHTML}
        </div>

        <!-- Content -->
        <div>${content}</div>

        <div style="text-align:center;margin-top:24px;font-size:10px;color:rgba(255,255,255,0.15);letter-spacing:0.08em;text-transform:uppercase">
          ${S.lastUpdate ? `Last updated ${S.lastUpdate}` : 'Reef Dashboard · Self-Hosted'}
        </div>
      </div>
    </div>`;

  if (S.tab === 'settings') prefillSettings();
  if (S.tab === 'programming' && S.allOutputs.length === 0) fetchAllOutputs();
  if (S.tab === 'jebao' && !S.jebaoLoaded) fetchJebaoDevices();
  if (S.tab === 'waterquality' && S.wqRecords.length === 0 && !S._wqFetching) fetchWaterQuality();
  if (S.tab === 'waterquality' && (S.wqTab === 'log' || S.wqTab === 'charts')) requestAnimationFrame(mountWqCharts);

  // Chat panel — appended to body so it floats over content
  const existing = document.getElementById('chat-panel');
  if (existing) existing.remove();
  if (S.chatOpen) {
    const el = document.createElement('div');
    el.innerHTML = chatPanelHTML();
    document.body.appendChild(el.firstElementChild);
    const msgs = document.getElementById('chat-messages');
    if (msgs) msgs.scrollTop = msgs.scrollHeight;
  }
}

// ── Event listeners ───────────────────────────────────────────────────────────
function attachListeners() {
  const root = document.getElementById('root');

  // Tab switching
  root.addEventListener('click', e => {
    const tb = e.target.closest('[data-tab]');
    if (tb) { S.tab = tb.dataset.tab; render(); return; }

    // Quick chips
    const chip = e.target.closest('[data-chip]');
    if (chip) { S[chip.dataset.chip] = !S[chip.dataset.chip]; render(); return; }

    // Alert toggles
    const tog = e.target.closest('[data-toggle-alert]');
    if (tog) { S.alerts[+tog.dataset.toggleAlert].on = !S.alerts[+tog.dataset.toggleAlert].on; render(); return; }

    // More outlets toggle
    if (e.target.closest('#more-toggle')) {
      S.moreOpen = !S.moreOpen;
      render();
      return;
    }

    // Outlet control
    const outBtn = e.target.closest('[data-outlet-did]');
    if (outBtn) { console.log('[click] outlet', outBtn.dataset.outletDid, outBtn.dataset.outletMode); controlOutlet(outBtn.dataset.outletDid, outBtn.dataset.outletMode); return; }

    // Programming pills
    const progTab = e.target.closest('[data-prog-tab]');
    if (progTab) { S.progTab = progTab.dataset.progTab; render(); return; }

    const progView = e.target.closest('[data-prog-view]');
    if (progView) { S.progView = progView.dataset.progView; render(); return; }

    // Reference toggle
    if (e.target.closest('#ref-toggle')) { S.refOpen = !S.refOpen; render(); return; }

    // Test connection
    if (e.target.closest('#test-btn')) { testConnection(); return; }

    // Jebao: toggle switch
    const jsw = e.target.closest('[data-jebao-switch]');
    if (jsw) { jebaoControl(jsw.dataset.jebaoSwitch, jsw.dataset.jebaoAttr, +jsw.dataset.jebaoNext); return; }

    // Jebao: discovery
    if (e.target.closest('#jebao-discover-btn')) { jebaoDiscover(); return; }

    // Jebao: manual add by IP
    if (e.target.closest('#jebao-add-ip-btn')) { jebaoAddByIp(); return; }

    // Jebao: add discovered device
    const jadd = e.target.closest('[data-jebao-add-ip]');
    if (jadd) { jebaoAddDevice(jadd.dataset.jebaoAddIp, jadd.dataset.jebaoAddPk, jadd.dataset.jebaoAddUid); return; }

    // Jebao: remove device
    const jdel = e.target.closest('[data-jebao-remove]');
    if (jdel) {
      const id = jdel.dataset.jebaoRemove;
      const dev = S.jebaoDevices.find(d => d.id === id);
      showModal(`Remove ${dev ? dev.name : 'this device'} from the dashboard? The device itself keeps running.`, () => {
        API.del(`/api/jebao/devices/${id}`).then(() => fetchJebaoDevices()).catch(() => {});
      });
      return;
    }
  });

  // Jebao: select + slider commits (change), slider live label (input)
  root.addEventListener('change', e => {
    const jsel = e.target.closest('[data-jebao-select]');
    if (jsel) { jebaoControl(jsel.dataset.jebaoSelect, jsel.dataset.jebaoAttr, +jsel.value); return; }
    const jrange = e.target.closest('[data-jebao-range]');
    if (jrange) { jebaoControl(jrange.dataset.jebaoRange, jrange.dataset.jebaoAttr, +jrange.value); return; }
  });
  root.addEventListener('input', e => {
    // Keep the typed IP in state without re-rendering, so the caret stays put.
    if (e.target.closest('[data-jebao-ip-input]')) { S.jebaoAddIp = e.target.value; return; }
    const jrange = e.target.closest('[data-jebao-range]');
    if (jrange) {
      const label = jrange.parentElement.querySelector('[data-jebao-range-val]');
      if (label) label.textContent = jrange.value;
    }
  });

  // Programming outlet selection
  root.addEventListener('click', e => {
    const progDid = e.target.closest('[data-prog-did]');
    if (progDid) {
      const did = progDid.dataset.progDid;
      S.selectedDid = did;
      S.progSaveMsg = null;
      if (!S.livePrograms[did]) {
        API.get(`/api/programs/${did}`).then(d => {
          S.liveOconf[did] = d;
          S.livePrograms[did] = d.prog || 'Fallback OFF\nSet OFF\n';
          render();
        }).catch(() => {
          S.livePrograms[did] = '';
          render();
        });
      }
      render();
      return;
    }

    // Programming save
    if (e.target.closest('#prog-save-btn')) { saveProgram(); return; }

    // AI insight
    if (e.target.closest('#ai-refresh-btn')) { fetchAiInsight(); return; }
    if (e.target.closest('#ai-chat-btn')) { S.chatOpen = true; render(); return; }

    // Water quality sub-tabs
    const wqTab = e.target.closest('[data-wq-tab]');
    if (wqTab) { S.wqTab = wqTab.dataset.wqTab; render(); return; }

    // Water quality delete
    const wqDel = e.target.closest('[data-wq-delete]');
    if (wqDel) {
      const id = wqDel.dataset.wqDelete;
      API.del(`/api/water-quality/${id}`).then(() => {
        S.wqRecords = S.wqRecords.filter(r => r.id !== id);
        fetchWaterQuality();
      }).catch(() => {});
      return;
    }
  });

  // Chat panel — body-level delegation (panel is outside #root)
  document.body.addEventListener('click', e => {
    if (e.target.closest('#chat-close-btn')) { S.chatOpen = false; render(); return; }
    if (e.target.closest('#chat-send-btn'))  { sendChatMessage(); return; }
    if (e.target.closest('#chat-clear-btn')) { S.chatMessages = []; render(); return; }
  });

  // ICP file picker label update
  document.body.addEventListener('change', e => {
    if (e.target.id === 'icp-file') {
      const name = e.target.files?.[0]?.name || '';
      const el = document.getElementById('icp-file-name');
      if (el) el.textContent = name ? `Selected: ${name}` : '';
    }
  });

  document.body.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey && document.activeElement?.id === 'chat-input') {
      e.preventDefault();
      sendChatMessage();
    }
  });

  // Settings form submit — delegated so it works after re-renders
  root.addEventListener('submit', async e => {
    if (e.target.closest('#wq-add-form')) {
      e.preventDefault();
      const date   = document.getElementById('wq-date')?.value;
      const type   = document.getElementById('wq-type')?.value || 'manual';
      const source = document.getElementById('wq-source')?.value.trim() || '';
      const notes  = document.getElementById('wq-notes')?.value.trim() || '';
      if (!date) { S.wqAddError = 'Please select a date.'; render(); return; }
      const params = {};
      document.querySelectorAll('[data-wq-param]').forEach(inp => {
        if (inp.value !== '') params[inp.dataset.wqParam] = parseFloat(inp.value);
      });
      if (Object.keys(params).length === 0) { S.wqAddError = 'Enter at least one parameter value.'; render(); return; }
      S.wqAddError = null;
      try {
        await API.post('/api/water-quality', { date, type, source, params, notes });
        S.wqTab = 'log';
        S.wqForm = { date:'', type:'manual', source:'', params:{} };
        await fetchWaterQuality();
      } catch(err) { S.wqAddError = err.message; render(); }
      return;
    }

    if (!e.target.closest('#settings-form')) return;
    e.preventDefault();
    const ip       = document.getElementById('apex-ip').value.trim();
    const username = document.getElementById('apex-username').value.trim() || 'admin';
    const password = document.getElementById('apex-password').value;
    const apiKey   = document.getElementById('anthropic-api-key')?.value || '';
    try {
      await API.put('/api/settings', { ip, username, password, anthropicApiKey: apiKey });
      showTestResult('Settings saved — reconnecting…', true);
      startPolling();
      // Refresh apiKeySet state
      const s = await API.get('/api/settings').catch(() => ({}));
      S.apiKeySet = !!s.apiKeySet;
      render();
    } catch(err) { showTestResult(err.message, false); }
  });
}

// ── Outlet control ────────────────────────────────────────────────────────────
async function controlOutlet(did, mode) {
  console.log('[controlOutlet] did:', did, 'mode:', mode, 'type:', typeof mode);
  // Optimistic update
  const outlet = S.outlets.find(o => o.did === did);
  S.outlets = S.outlets.map(o => {
    if (o.did !== did) return o;
    const stateMap = { on:'MON', off:'MOF', auto:'AON' };
    return { ...o, state: stateMap[mode] || o.state };
  });
  render();
  try {
    // Pass name for legacy CGI firmware (uses outlet name not DID)
    await API.put(`/api/outlets/${did}`, { mode, name: outlet?.name, type: outlet?.type });
    await poll();
  } catch(e) {
    console.error('Outlet control failed:', e.message);
    await poll();
  }
}

// ── Settings helpers ──────────────────────────────────────────────────────────
async function prefillSettings() {
  try {
    const s = await API.get('/api/settings');
    const ipEl = document.getElementById('apex-ip');
    const unEl = document.getElementById('apex-username');
    if (ipEl) ipEl.value = s.ip || '';
    if (unEl) unEl.value = s.username || 'admin';
    if (S.apiKeySet !== !!s.apiKeySet) { S.apiKeySet = !!s.apiKeySet; render(); }
  } catch(_) {}
}

async function testConnection() {
  const btn = document.getElementById('test-btn');
  if (btn) { btn.innerHTML = '<span class="spinner"></span>Testing…'; btn.disabled = true; }

  // Save current form values first
  const ip  = document.getElementById('apex-ip')?.value.trim();
  const un  = document.getElementById('apex-username')?.value.trim() || 'admin';
  const pw  = document.getElementById('apex-password')?.value;
  if (ip) await API.put('/api/settings', { ip, username:un, password:pw }).catch(()=>{});

  try {
    const info = await API.get('/api/info');
    const name = info?.system?.hostname || info?.system?.serial || info?.istat?.hostname || info?.istat?.serial || JSON.stringify(info).slice(0,60);
    showTestResult(`✓ Connected — ${name}`, true);
  } catch(e) {
    showTestResult(`✗ ${e.message}`, false);
  } finally {
    if (btn) { btn.textContent = 'Test Connection'; btn.disabled = false; }
  }
}

function showTestResult(msg, ok) {
  const el = document.getElementById('test-result');
  if (!el) return;
  el.textContent = msg;
  el.className = '';
  el.style.cssText = `margin-top:16px;padding:12px 14px;border-radius:8px;font-size:13px;
    background:${ok?'rgba(34,197,94,0.1)':'rgba(239,68,68,0.1)'};
    border:1px solid ${ok?'rgba(34,197,94,0.25)':'rgba(239,68,68,0.25)'};
    color:${ok?'#86efac':'#fca5a5'}`;
}

// ── Poll ──────────────────────────────────────────────────────────────────────
async function poll() {
  try {
    const data = await API.get('/api/status');
    processStatus(data);
    S.connected  = true;
    S.lastUpdate = new Date().toLocaleTimeString();
    if (S.tab === 'dashboard' || S.tab === 'programming') render();
  } catch(e) {
    const wasConnected = S.connected;
    S.connected = false;
    if (wasConnected) render();
    if (!e.message.includes('not configured')) console.warn('[poll]', e.message);
  }
}

function startPolling(ms = 10000) {
  if (S.pollTimer) clearInterval(S.pollTimer);
  poll();
  S.pollTimer = setInterval(poll, ms);
}

// ── Water quality chart mount ─────────────────────────────────────────────────
// Called after render() when on the waterquality log tab, to init Chart.js canvases.
const _wqChartInstances = {};
function mountWqCharts() {
  if (typeof Chart === 'undefined') return;
  document.querySelectorAll('[id^="wqchart_"]').forEach(canvas => {
    const id = canvas.id;
    if (_wqChartInstances[id]) { _wqChartInstances[id].destroy(); }
    let pts, refs;
    try { pts = JSON.parse(canvas.dataset.pts); } catch(_) { return; }
    try { refs = JSON.parse(canvas.dataset.refs || '[]'); } catch(_) { refs = []; }
    const color = canvas.dataset.color;
    const isFullChart = canvas.height >= 100;

    const refLines = refs.filter(r => r.v && r.l).map(r => ({
      type: 'line',
      yMin: r.v, yMax: r.v,
      borderColor: 'rgba(255,255,255,0.12)',
      borderWidth: 1,
      borderDash: [4,4],
      label: { display: true, content: r.l, color: 'rgba(255,255,255,0.25)', font: { size: 9 }, position: 'end' }
    }));

    _wqChartInstances[id] = new Chart(canvas, {
      type: 'line',
      data: {
        labels: pts.map(p => p.x),
        datasets: [{
          data: pts.map(p => p.y),
          borderColor: color,
          backgroundColor: color + '18',
          borderWidth: isFullChart ? 2 : 1.5,
          pointRadius: isFullChart ? 4 : 2,
          pointBackgroundColor: color,
          fill: true,
          tension: 0.3,
        }]
      },
      options: {
        animation: false,
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(15,20,25,0.95)',
            titleColor: 'rgba(255,255,255,0.5)',
            bodyColor: '#e6e6e6',
            callbacks: { title: items => items[0].label, label: ctx => ctx.parsed.y }
          },
          annotation: refLines.length ? { annotations: refLines } : undefined,
        },
        scales: {
          x: {
            ticks: { color:'rgba(255,255,255,0.25)', font:{size:8}, maxTicksLimit: isFullChart?8:5 },
            grid: { color:'rgba(255,255,255,0.04)' }
          },
          y: {
            ticks: { color:'rgba(255,255,255,0.25)', font:{size:8}, maxTicksLimit: isFullChart?5:4 },
            grid: { color:'rgba(255,255,255,0.04)' }
          },
        }
      }
    });
  });
}

// ── AI fetch functions ────────────────────────────────────────────────────────
async function fetchAiInsight() {
  if (!S.apiKeySet) return;
  S.aiInsightLoading = true; S.aiInsightError = null;
  if (S.tab === 'dashboard') render();
  try {
    const data = await API.post('/api/ai/insight', {});
    S.aiInsights = Array.isArray(data.insights) ? data.insights : [];
    S.aiInsightLoading = false;
  } catch(e) {
    S.aiInsightError = e.message;
    S.aiInsightLoading = false;
  }
  if (S.tab === 'dashboard') render();
}

async function sendChatMessage() {
  const input = document.getElementById('chat-input');
  const text = input ? input.value.trim() : '';
  if (!text || S.chatLoading) return;
  S.chatMessages.push({ role: 'user', content: text });
  S.chatLoading = true;
  if (input) input.value = '';
  render();
  try {
    const data = await API.post('/api/ai/chat', { messages: S.chatMessages });
    S.chatMessages.push({ role: 'assistant', content: data.reply });
  } catch(e) {
    S.chatMessages.push({ role: 'assistant', content: `Error: ${e.message}` });
  }
  S.chatLoading = false;
  render();
}

// ── Programming fetch/save ────────────────────────────────────────────────────
async function fetchAllOutputs() {
  try {
    const data = await API.get('/api/all-outputs');
    if (Array.isArray(data)) { S.allOutputs = data; render(); }
  } catch(_) {}
}

async function saveProgram() {
  if (!S.selectedDid || S.progSaving) return;
  const ta = document.getElementById('prog-editor');
  if (!ta) return;
  S.progSaving = true; S.progSaveMsg = null;
  render();
  try {
    // Apex needs the full oconf object back with updated fields
    const nameEl = document.getElementById('prog-name');
    const iconEl = document.getElementById('prog-icon');
    const oconf = {
      ...(S.liveOconf[S.selectedDid] || {}),
      prog: ta.value,
      ...(nameEl?.value.trim() ? { name: nameEl.value.trim() } : {}),
      ...(iconEl?.value ? { icon: iconEl.value } : {}),
    };
    await API.put(`/api/programs/${S.selectedDid}`, oconf);
    S.livePrograms[S.selectedDid] = ta.value;
    S.liveOconf[S.selectedDid] = oconf;
    // Update sidebar name if renamed
    if (oconf.name) {
      S.allOutputs = S.allOutputs.map(o => o.did === S.selectedDid ? { ...o, name: oconf.name, _empty: false } : o);
      // If this was an empty virtual slot, add it to allOutputs
      if (!S.allOutputs.find(o => o.did === S.selectedDid)) {
        S.allOutputs.push({ did: S.selectedDid, name: oconf.name, type: 'virtual', state: 'AOF' });
      }
    }
    S.progSaveMsg = { ok: true, text: 'Saved — live in Apex Fusion' };
  } catch(e) {
    S.progSaveMsg = { ok: false, text: e.message };
  }
  S.progSaving = false;
  render();
}

// ── Jebao fetch / control ─────────────────────────────────────────────────────
async function fetchJebaoDevices() {
  try {
    const data = await API.get('/api/jebao/devices');
    if (Array.isArray(data)) {
      S.jebaoDevices = data;
      S.jebaoLoaded = true;
      if (S.tab === 'jebao') render();
    }
  } catch (_) {}
}

async function jebaoControl(id, attr, value) {
  if (S.jebaoBusy[id]) return;
  S.jebaoBusy[id] = true;
  S.jebaoError = null;
  render();
  try {
    await API.put(`/api/jebao/devices/${id}/control`, { updates: { [attr]: value } });
    // Optimistic update; the next poll confirms against real device state.
    const dev = S.jebaoDevices.find(d => d.id === id);
    const ctl = dev && dev.controls.find(c => c.name === attr);
    if (ctl) ctl.value = ctl.kind === 'switch' ? !!value : value;
  } catch (e) {
    S.jebaoError = `${attr}: ${e.message}`;
  }
  delete S.jebaoBusy[id];
  render();
  setTimeout(fetchJebaoDevices, 800);
}

async function jebaoDiscover() {
  if (S.jebaoDiscovering) return;
  S.jebaoDiscovering = true;
  S.jebaoError = null;
  S.jebaoNotice = null;
  render();
  try {
    S.jebaoDiscovered = await API.post('/api/jebao/discover', {});
  } catch (e) {
    S.jebaoError = e.message;
  }
  S.jebaoDiscovering = false;
  render();
}

// Manual add: the server unicast-probes the address first, so a typo or an
// unreachable device fails here with a message instead of silently sitting in
// the list as "disconnected".
async function jebaoAddByIp() {
  const ip = (S.jebaoAddIp || '').trim();
  if (!ip) { S.jebaoError = 'Enter the device IP address first'; render(); return; }
  if (S.jebaoAddingIp) return;
  S.jebaoAddingIp = true;
  S.jebaoError = null;
  S.jebaoNotice = `Probing ${ip}…`;
  render();
  try {
    const meta = await API.post('/api/jebao/devices/by-ip', { ip });
    S.jebaoAddIp = '';
    S.jebaoNotice = `Added ${meta.name} at ${meta.ip}`;
    await fetchJebaoDevices();
  } catch (e) {
    S.jebaoError = e.message;
    S.jebaoNotice = null;
  }
  S.jebaoAddingIp = false;
  render();
}

async function jebaoAddDevice(ip, productKey, uid) {
  S.jebaoError = null;
  try {
    await API.post('/api/jebao/devices', { ip, productKey, uid });
    if (S.jebaoDiscovered)
      S.jebaoDiscovered = S.jebaoDiscovered.map(d => d.ip === ip ? { ...d, alreadyAdded: true } : d);
    await fetchJebaoDevices();
  } catch (e) {
    S.jebaoError = e.message;
    render();
  }
}

// ── Water quality fetch ───────────────────────────────────────────────────────
async function fetchWaterQuality() {
  if (S._wqFetching) return;
  S._wqFetching = true;
  try {
    const [records, compare] = await Promise.all([
      API.get('/api/water-quality'),
      API.get('/api/water-quality/compare'),
    ]);
    if (Array.isArray(records)) S.wqRecords = records;
    if (Array.isArray(compare)) S.wqCompare = compare;
    if (S.tab === 'waterquality') render();
  } catch(_) {}
  S._wqFetching = false;
}

// ── Outlet history fetch ──────────────────────────────────────────────────────
// Pulls 7-day runtime for the Kalk doser outlet (Doser_1_7) from the server.
// Refreshes every 30 min to match server aggregation cadence.
async function fetchOutletHistory() {
  try {
    const data = await API.get('/api/history/Kalk_2_3');
    if (Array.isArray(data)) S.outletHistory = data;
  } catch(_) {}
}

async function fetchProbeHistory() {
  try {
    const [tempData, phData] = await Promise.all([
      API.get('/api/probe-history/Temp'),
      API.get('/api/probe-history/pH'),
    ]);
    if (Array.isArray(tempData) && tempData.length) S.probeHistory.Temp = tempData;
    if (Array.isArray(phData)   && phData.length)   S.probeHistory.pH   = phData;
    if (S.tab === 'dashboard') render();
  } catch(_) {}
}

// ── Init ──────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Modal cancel
  document.getElementById('modal-cancel')?.addEventListener('click', () => {
    document.getElementById('modal-overlay').classList.add('hidden');
  });

  render();
  attachListeners();   // once only — event delegation on #root survives innerHTML replacements
  startPolling();
  fetchOutletHistory();
  fetchProbeHistory();
  // Load apiKeySet state then trigger AI insight
  API.get('/api/settings').then(s => {
    S.apiKeySet = !!s.apiKeySet;
    fetchAiInsight();
  }).catch(() => {});
  setInterval(fetchOutletHistory, 30 * 60 * 1000);
  setInterval(fetchProbeHistory,  10 * 60 * 1000);
  setInterval(fetchAiInsight,     15 * 60 * 1000);
  // Jebao devices push state to the server; poll the server while the tab is open
  setInterval(() => { if (S.tab === 'jebao') fetchJebaoDevices(); }, 5000);
});
