
const TWOSIX_REMOTE_STANDALONE_B64="PCFkb2N0eXBlIGh0bWw+CjxodG1sIGxhbmc9InB0LUJSIj4KPGhlYWQ+CjxtZXRhIGNoYXJzZXQ9InV0Zi04Ij4KPG1ldGEgbmFtZT0idmlld3BvcnQiIGNvbnRlbnQ9IndpZHRoPWRldmljZS13aWR0aCxpbml0aWFsLXNjYWxlPTEsdmlld3BvcnQtZml0PWNvdmVyIj4KPG1ldGEgbmFtZT0idGhlbWUtY29sb3IiIGNvbnRlbnQ9IiMwYjVjZmYiPgo8dGl0bGU+VHdvU2l4IDMuMCBSZW1vdGUgUmVhbDwvdGl0bGU+CjxzdHlsZT4KOnJvb3R7LS1iZzojMDcxMTFmOy0tcGFuZWw6IzBkMWIyZDstLWxpbmU6IzIxMzk1NDstLXRleHQ6I2VkZjZmZjstLW11dGVkOiM5ZGIyYzk7LS1hY2NlbnQ6IzBiNWNmZjstLW9rOiM2YmU3OTI7LS13YXJuOiNmZmQxNjZ9Cip7Ym94LXNpemluZzpib3JkZXItYm94fWJvZHl7bWFyZ2luOjA7Zm9udC1mYW1pbHk6SW50ZXIsU2Vnb2UgVUksQXJpYWwsc2Fucy1zZXJpZjtiYWNrZ3JvdW5kOmxpbmVhci1ncmFkaWVudCgxNjBkZWcsIzA3MTExZiwjMTAyMzNhKTtjb2xvcjp2YXIoLS10ZXh0KTttaW4taGVpZ2h0OjEwMHZofQpoZWFkZXJ7cG9zaXRpb246c3RpY2t5O3RvcDowO2JhY2tncm91bmQ6IzA4MTQyMWVjO2JhY2tkcm9wLWZpbHRlcjpibHVyKDE4cHgpO3BhZGRpbmc6MTRweCAxNnB4O2JvcmRlci1ib3R0b206MXB4IHNvbGlkIHZhcigtLWxpbmUpO3otaW5kZXg6NX0KbWFpbnttYXgtd2lkdGg6ODIwcHg7bWFyZ2luOmF1dG87cGFkZGluZzoxNnB4IDE2cHggMTAwcHh9LmNhcmR7YmFja2dyb3VuZDojMGMxOTI5ZWM7Ym9yZGVyOjFweCBzb2xpZCB2YXIoLS1saW5lKTtib3JkZXItcmFkaXVzOjE4cHg7cGFkZGluZzoxNnB4O21hcmdpbi1ib3R0b206MTRweH0KaDF7Zm9udC1zaXplOjIycHg7bWFyZ2luOjB9aDJ7Zm9udC1zaXplOjE4cHg7bWFyZ2luLXRvcDowfXB7bGluZS1oZWlnaHQ6MS41fS5tdXRlZHtjb2xvcjp2YXIoLS1tdXRlZCk7Zm9udC1zaXplOjEzcHh9CmxhYmVse2Rpc3BsYXk6YmxvY2s7bWFyZ2luOjEycHggMDtmb250LXNpemU6MTNweDtjb2xvcjp2YXIoLS1tdXRlZCl9aW5wdXQsYnV0dG9ue2ZvbnQ6aW5oZXJpdH1pbnB1dHt3aWR0aDoxMDAlO21hcmdpbi10b3A6NnB4O3BhZGRpbmc6MTJweDtib3JkZXItcmFkaXVzOjEycHg7Ym9yZGVyOjFweCBzb2xpZCB2YXIoLS1saW5lKTtiYWNrZ3JvdW5kOiMwNzExMWQ7Y29sb3I6dmFyKC0tdGV4dCl9CmJ1dHRvbntib3JkZXI6MDtib3JkZXItcmFkaXVzOjEycHg7cGFkZGluZzoxMnB4IDE0cHg7YmFja2dyb3VuZDojMTUyYjQ2O2NvbG9yOnZhcigtLXRleHQpfWJ1dHRvbi5wcmltYXJ5e2JhY2tncm91bmQ6bGluZWFyLWdyYWRpZW50KDEzNWRlZyx2YXIoLS1hY2NlbnQpLCMzNDdmZmYpfQpidXR0b246ZGlzYWJsZWR7b3BhY2l0eTouNDV9LmdyaWR7ZGlzcGxheTpncmlkO2dyaWQtdGVtcGxhdGUtY29sdW1uczoxZnIgMWZyO2dhcDoxMHB4fS5hY3Rpb25ze2Rpc3BsYXk6ZmxleDtnYXA6OHB4O2ZsZXgtd3JhcDp3cmFwfQouc3RhdHVze3BhZGRpbmc6MTBweCAxMnB4O2JvcmRlci1yYWRpdXM6MTJweDtiYWNrZ3JvdW5kOiMxMDIzM2I7Ym9yZGVyOjFweCBzb2xpZCB2YXIoLS1saW5lKX0ub2t7Y29sb3I6dmFyKC0tb2spfS53YXJue2NvbG9yOnZhcigtLXdhcm4pfQouc3RlcHtkaXNwbGF5OmZsZXg7Z2FwOjEycHg7YWxpZ24taXRlbXM6ZmxleC1zdGFydDttYXJnaW46MTJweCAwfS5udW17d2lkdGg6MzBweDtoZWlnaHQ6MzBweDtib3JkZXItcmFkaXVzOjUwJTtkaXNwbGF5OmdyaWQ7cGxhY2UtaXRlbXM6Y2VudGVyO2JhY2tncm91bmQ6IzBiNWNmZjtmbGV4OjAgMCBhdXRvO2ZvbnQtd2VpZ2h0OjcwMH0KY29kZXtkaXNwbGF5OmJsb2NrO3doaXRlLXNwYWNlOnByZS13cmFwO3dvcmQtYnJlYWs6YnJlYWstd29yZDtiYWNrZ3JvdW5kOiMwNjEwMWE7Ym9yZGVyOjFweCBzb2xpZCB2YXIoLS1saW5lKTtwYWRkaW5nOjEwcHg7Ym9yZGVyLXJhZGl1czoxMHB4fQouc2Vzc2lvbntib3JkZXItdG9wOjFweCBzb2xpZCB2YXIoLS1saW5lKTtwYWRkaW5nLXRvcDoxMnB4O21hcmdpbi10b3A6MTJweH0uc2Vzc2lvbjpmaXJzdC1jaGlsZHtib3JkZXItdG9wOjB9CmZvb3Rlcntwb3NpdGlvbjpmaXhlZDtib3R0b206MDtsZWZ0OjA7cmlnaHQ6MDtiYWNrZ3JvdW5kOiMwNzExMWZlYjtib3JkZXItdG9wOjFweCBzb2xpZCB2YXIoLS1saW5lKTtwYWRkaW5nOjEwcHggMTZweDtkaXNwbGF5OmdyaWQ7Z3JpZC10ZW1wbGF0ZS1jb2x1bW5zOnJlcGVhdCgzLDFmcik7Z2FwOjhweH0KLnNtYWxse2ZvbnQtc2l6ZToxMnB4fS5oaWRkZW57ZGlzcGxheTpub25lIWltcG9ydGFudH0KQG1lZGlhKG1heC13aWR0aDo1NjBweCl7LmdyaWR7Z3JpZC10ZW1wbGF0ZS1jb2x1bW5zOjFmcn19Cjwvc3R5bGU+CjwvaGVhZD4KPGJvZHk+CjxoZWFkZXI+CjxoMT5Ud29TaXggMy4wIFJlbW90ZSBSZWFsPC9oMT4KPGRpdiBjbGFzcz0ibXV0ZWQiPkFjZXNzbyByZW1vdG8gcmVhbCBjb20gc2Vydmlkb3IgcHLDs3ByaW8gZSBjb25zZW50aW1lbnRvPC9kaXY+CjwvaGVhZGVyPgo8bWFpbj4KPHNlY3Rpb24gY2xhc3M9ImNhcmQiPgo8aDI+Q29uZmlndXJhw6fDo28gZG8gc2Vydmlkb3I8L2gyPgo8cCBjbGFzcz0ibXV0ZWQiPlByZWVuY2hhIHVtYSB2ZXogb3MgZGFkb3MgcHJvZHV6aWRvcyBwZWxvIGluc3RhbGFkb3IgZG8gVHdvU2l4IEdhdGV3YXkuPC9wPgo8bGFiZWw+U2Vydmlkb3IgSUQvUmVsYXkKPGlucHV0IGlkPSJzZXJ2ZXIiIHBsYWNlaG9sZGVyPSJyZW1vdGUuc2V1ZG9taW5pby5jb20uYnIiPgo8L2xhYmVsPgo8bGFiZWw+Q2hhdmUgcMO6YmxpY2EgZG8gc2Vydmlkb3IKPGlucHV0IGlkPSJrZXkiIHBsYWNlaG9sZGVyPSJDb2xlIGEgY2hhdmUgaWRfZWQyNTUxOS5wdWIiPgo8L2xhYmVsPgo8ZGl2IGNsYXNzPSJhY3Rpb25zIj4KPGJ1dHRvbiBpZD0ic2F2ZVNlcnZlciI+U2FsdmFyIG5lc3RlIGFwYXJlbGhvPC9idXR0b24+CjxidXR0b24gaWQ9ImNvcHlTZXJ2ZXIiPkNvcGlhciBzZXJ2aWRvcjwvYnV0dG9uPgo8YnV0dG9uIGlkPSJjb3B5S2V5Ij5Db3BpYXIgY2hhdmU8L2J1dHRvbj4KPC9kaXY+CjxkaXYgaWQ9InNlcnZlclN0YXRlIiBjbGFzcz0ic3RhdHVzIHdhcm4iIHN0eWxlPSJtYXJnaW4tdG9wOjEycHgiPlNlcnZpZG9yIGFpbmRhIG7Do28gY29uZmlndXJhZG8uPC9kaXY+Cjwvc2VjdGlvbj4KCjxzZWN0aW9uIGNsYXNzPSJjYXJkIj4KPGgyPkNvbXB1dGFkb3IgcmVtb3RvPC9oMj4KPGRpdiBjbGFzcz0ic3RlcCI+PHNwYW4gY2xhc3M9Im51bSI+MTwvc3Bhbj48ZGl2PkV4ZWN1dGUgbyBjbGllbnRlIFJ1c3REZXNrIG5vIFdpbmRvd3MgcmVtb3RvLjwvZGl2PjwvZGl2Pgo8ZGl2IGNsYXNzPSJzdGVwIj48c3BhbiBjbGFzcz0ibnVtIj4yPC9zcGFuPjxkaXY+RW0gPGI+Q29uZmlndXJhw6fDtWVzIOKGkiBSZWRlIOKGkiBJRC9SZWxheSBTZXJ2ZXI8L2I+LCBpbmZvcm1lIGFwZW5hcyBvIHNlcnZpZG9yIGFjaW1hIGUgYSBjaGF2ZSBww7pibGljYS4gTyBSZWxheSBwb2RlIGZpY2FyIGVtIGJyYW5jby48L2Rpdj48L2Rpdj4KPGRpdiBjbGFzcz0ic3RlcCI+PHNwYW4gY2xhc3M9Im51bSI+Mzwvc3Bhbj48ZGl2PkNvcGllIG8gPGI+SUQ8L2I+IGV4aWJpZG8gcGVsbyBjbGllbnRlIGUgdXNlIGEgc2VuaGEgdGVtcG9yw6FyaWEgb3UgYXByb3ZlIGEgc29saWNpdGHDp8OjbyBubyBjb21wdXRhZG9yIHJlbW90by48L2Rpdj48L2Rpdj4KPHAgY2xhc3M9Im11dGVkIj5BIFYzLjAgbsOjbyBjcmlhIHNlbmhhIHBlcm1hbmVudGUgbmVtIGFjZXNzbyBvY3VsdG8gYXV0b21hdGljYW1lbnRlLjwvcD4KPC9zZWN0aW9uPgoKPHNlY3Rpb24gY2xhc3M9ImNhcmQiPgo8aDI+Q29uZWN0YXI8L2gyPgo8ZGl2IGNsYXNzPSJncmlkIj4KPGxhYmVsPklEIGRvIGNvbXB1dGFkb3IKPGlucHV0IGlkPSJyZW1vdGVJZCIgaW5wdXRtb2RlPSJudW1lcmljIiBwbGFjZWhvbGRlcj0iRXguOiAxMjMgNDU2IDc4OSI+CjwvbGFiZWw+CjxsYWJlbD5DaGFtYWRvIC8ganVzdGlmaWNhdGl2YQo8aW5wdXQgaWQ9InRpY2tldCIgcGxhY2Vob2xkZXI9IkV4LjogSU5DLTIwMjYtMTA0MiI+CjwvbGFiZWw+CjwvZGl2Pgo8bGFiZWw+T3BlcmFkb3IKPGlucHV0IGlkPSJvcGVyYXRvciIgcGxhY2Vob2xkZXI9Ik5vbWUgZG8gb3BlcmFkb3IiPgo8L2xhYmVsPgo8bGFiZWw+PGlucHV0IGlkPSJjb25zZW50IiB0eXBlPSJjaGVja2JveCIgY2hlY2tlZCBzdHlsZT0id2lkdGg6YXV0bzttYXJnaW4tcmlnaHQ6N3B4Ij4gQ29uZmlybW8gcXVlIG8gYWNlc3NvIGZvaSBhdXRvcml6YWRvIHBlbG8gcmVzcG9uc8OhdmVsL3VzdcOhcmlvIGRvIGVxdWlwYW1lbnRvPC9sYWJlbD4KPGRpdiBjbGFzcz0iYWN0aW9ucyI+CjxidXR0b24gaWQ9InJlZ2lzdGVyIiBjbGFzcz0icHJpbWFyeSI+UmVnaXN0cmFyIHNlc3PDo288L2J1dHRvbj4KPGJ1dHRvbiBpZD0ib3BlbldlYiIgY2xhc3M9InByaW1hcnkiPkFicmlyIGNvbnRyb2xlIHJlbW90byByZWFsPC9idXR0b24+CjwvZGl2Pgo8cCBjbGFzcz0ibXV0ZWQiPk8gYm90w6NvIGFicmUgbyBjbGllbnRlIFdlYiBvZmljaWFsLiBBIHNlbmhhIGRhIHNlc3PDo28gbsOjbyDDqSBhcm1hemVuYWRhIHBlbG8gVHdvU2l4LjwvcD4KPC9zZWN0aW9uPgoKPHNlY3Rpb24gY2xhc3M9ImNhcmQiPgo8aDI+QXVkaXRvcmlhIGxvY2FsPC9oMj4KPGRpdiBpZD0ic2Vzc2lvbnMiPjwvZGl2Pgo8ZGl2IGNsYXNzPSJhY3Rpb25zIj4KPGJ1dHRvbiBpZD0iZXhwb3J0SnNvbiI+RXhwb3J0YXIgSlNPTjwvYnV0dG9uPgo8YnV0dG9uIGlkPSJleHBvcnRDc3YiPkV4cG9ydGFyIENTVjwvYnV0dG9uPgo8L2Rpdj4KPC9zZWN0aW9uPgoKPHNlY3Rpb24gY2xhc3M9ImNhcmQiPgo8aDI+RXN0YWRvIGRhIGFycXVpdGV0dXJhPC9oMj4KPGRpdiBjbGFzcz0ic3RhdHVzIG9rIj7inJMgVHdvU2l4IFdlYi9QV0E6IGludGVyZmFjZSBlIGF1ZGl0b3JpYTwvZGl2Pgo8ZGl2IGNsYXNzPSJzdGF0dXMgb2siIHN0eWxlPSJtYXJnaW4tdG9wOjdweCI+4pyTIEdhdGV3YXk6IElEICsgcmVsYXkgcHLDs3ByaW9zLCBjcmlwdG9ncmFmYWRvczwvZGl2Pgo8ZGl2IGNsYXNzPSJzdGF0dXMgb2siIHN0eWxlPSJtYXJnaW4tdG9wOjdweCI+4pyTIENvbnRyb2xlOiBjbGllbnRlIHdlYi9kZXNrdG9wIFJ1c3REZXNrPC9kaXY+CjxkaXYgY2xhc3M9InN0YXR1cyB3YXJuIiBzdHlsZT0ibWFyZ2luLXRvcDo3cHgiPk8gR2F0ZXdheSBwcmVjaXNhIGVzdGFyIGltcGxhbnRhZG8gZW0gdW0gc2Vydmlkb3IgTGludXggY29tIGRvbcOtbmlvIGFwb250YWRvIHBhcmEgZWxlLjwvZGl2Pgo8L3NlY3Rpb24+CjxzZWN0aW9uIGNsYXNzPSJjYXJkIj48cCBjbGFzcz0ibXV0ZWQiIHN0eWxlPSJ0ZXh0LWFsaWduOmNlbnRlciI+wqkgMjAyNiBOYWlsc29uIFJvZHJpZ3VlcyBkZSBMaW1hPC9wPjwvc2VjdGlvbj4KPC9tYWluPgo8Zm9vdGVyPgo8YnV0dG9uIG9uY2xpY2s9Imhpc3RvcnkuYmFjaygpIj7ijIIgVHdvU2l4PC9idXR0b24+CjxidXR0b24gb25jbGljaz0iZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JlbW90ZUlkJykuZm9jdXMoKSI+77yLIEFjZXNzbzwvYnV0dG9uPgo8YnV0dG9uIGlkPSJoZWxwQnRuIj4/IEFqdWRhPC9idXR0b24+CjwvZm9vdGVyPgo8c2NyaXB0Pgpjb25zdCBLRVk9InR3b3NpeC5yZW1vdGUucmVhbC52MyI7CmxldCBkYXRhPXtzZXJ2ZXI6IiIsa2V5OiIiLHNlc3Npb25zOltdfTsKdHJ5e2RhdGE9T2JqZWN0LmFzc2lnbihkYXRhLEpTT04ucGFyc2UobG9jYWxTdG9yYWdlLmdldEl0ZW0oS0VZKXx8Int9IikpfWNhdGNoe30KY29uc3QgJD1zPT5kb2N1bWVudC5xdWVyeVNlbGVjdG9yKHMpOwpmdW5jdGlvbiBzYXZlKCl7bG9jYWxTdG9yYWdlLnNldEl0ZW0oS0VZLEpTT04uc3RyaW5naWZ5KGRhdGEpKX0KZnVuY3Rpb24gZXNjKHMpe3JldHVybiBTdHJpbmcocz8/IiIpLnJlcGxhY2UoL1smPD4iJ10vZyxtPT4oeyImIjoiJmFtcDsiLCI8IjoiJmx0OyIsIj4iOiImZ3Q7IiwnIic6IiZxdW90OyIsIiciOiImIzM5OyJ9W21dKSl9CmZ1bmN0aW9uIHNlc3Npb25JZCgpe2NvbnN0IGQ9bmV3IERhdGUoKSxwPW49PlN0cmluZyhuKS5wYWRTdGFydCgyLCIwIik7cmV0dXJuIGBUUzMtJHtkLmdldEZ1bGxZZWFyKCl9JHtwKGQuZ2V0TW9udGgoKSsxKX0ke3AoZC5nZXREYXRlKCkpfS0ke3AoZC5nZXRIb3VycygpKX0ke3AoZC5nZXRNaW51dGVzKCkpfSR7cChkLmdldFNlY29uZHMoKSl9YH0KYXN5bmMgZnVuY3Rpb24gY29weVRleHQodil7dHJ5e2F3YWl0IG5hdmlnYXRvci5jbGlwYm9hcmQud3JpdGVUZXh0KHYpO2FsZXJ0KCJDb3BpYWRvLiIpfWNhdGNoe3Byb21wdCgiQ29waWU6Iix2KX19CiQoIiNzZXJ2ZXIiKS52YWx1ZT1kYXRhLnNlcnZlcnx8IiI7JCgiI2tleSIpLnZhbHVlPWRhdGEua2V5fHwiIjsKZnVuY3Rpb24gdXBkYXRlU3RhdGUoKXtjb25zdCBvaz1kYXRhLnNlcnZlciYmZGF0YS5rZXk7JCgiI3NlcnZlclN0YXRlIikuY2xhc3NOYW1lPSJzdGF0dXMgIisob2s/Im9rIjoid2FybiIpOyQoIiNzZXJ2ZXJTdGF0ZSIpLnRleHRDb250ZW50PW9rPyLinJMgU2Vydmlkb3IgZSBjaGF2ZSBjb25maWd1cmFkb3MgbmVzdGUgYXBhcmVsaG8uIjoiU2Vydmlkb3IgYWluZGEgbsOjbyBjb25maWd1cmFkby4ifQokKCIjc2F2ZVNlcnZlciIpLm9uY2xpY2s9KCk9Pntjb25zdCBzPSQoIiNzZXJ2ZXIiKS52YWx1ZS50cmltKCkucmVwbGFjZSgvXmh0dHBzPzpcL1wvL2ksIiIpLnJlcGxhY2UoL1wvKyQvLCIiKSxrPSQoIiNrZXkiKS52YWx1ZS50cmltKCk7aWYoIXN8fCFrKXthbGVydCgiSW5mb3JtZSBzZXJ2aWRvciBlIGNoYXZlIHDDumJsaWNhLiIpO3JldHVybn1pZigvW1wvXHNdLy50ZXN0KHMpKXthbGVydCgiSW5mb3JtZSBzb21lbnRlIG8gaG9zdG5hbWUsIHBvciBleGVtcGxvIHJlbW90ZS5leGVtcGxvLmNvbS5iciIpO3JldHVybn1kYXRhLnNlcnZlcj1zO2RhdGEua2V5PWs7c2F2ZSgpO3VwZGF0ZVN0YXRlKCl9OwokKCIjY29weVNlcnZlciIpLm9uY2xpY2s9KCk9PmNvcHlUZXh0KCQoIiNzZXJ2ZXIiKS52YWx1ZS50cmltKCkpOwokKCIjY29weUtleSIpLm9uY2xpY2s9KCk9PmNvcHlUZXh0KCQoIiNrZXkiKS52YWx1ZS50cmltKCkpOwpmdW5jdGlvbiBhY3RpdmVSZWNvcmQoKXtyZXR1cm4gWy4uLmRhdGEuc2Vzc2lvbnNdLnJldmVyc2UoKS5maW5kKHM9PnMuc3RhdHVzPT09InJlZ2lzdGVyZWQiKX0KJCgiI3JlZ2lzdGVyIikub25jbGljaz0oKT0+e2NvbnN0IGlkPSQoIiNyZW1vdGVJZCIpLnZhbHVlLnRyaW0oKSxvcGVyYXRvcj0kKCIjb3BlcmF0b3IiKS52YWx1ZS50cmltKCksdGlja2V0PSQoIiN0aWNrZXQiKS52YWx1ZS50cmltKCk7aWYoIWRhdGEuc2VydmVyfHwhZGF0YS5rZXkpe2FsZXJ0KCJTYWx2ZSBwcmltZWlybyBvIHNlcnZpZG9yIGUgYSBjaGF2ZS4iKTtyZXR1cm59aWYoIWlkfHwhb3BlcmF0b3Ipe2FsZXJ0KCJJbmZvcm1lIElEIGUgb3BlcmFkb3IuIik7cmV0dXJufWlmKCEkKCIjY29uc2VudCIpLmNoZWNrZWQpe2FsZXJ0KCJDb25maXJtZSBhIGF1dG9yaXphw6fDo28gYW50ZXMgZGUgcmVnaXN0cmFyLiIpO3JldHVybn1jb25zdCBzPXtzZXNzaW9uOnNlc3Npb25JZCgpLHJlbW90ZUlkOmlkLG9wZXJhdG9yLHRpY2tldCxzZXJ2ZXI6ZGF0YS5zZXJ2ZXIsc3RhdHVzOiJyZWdpc3RlcmVkIixjcmVhdGVkOkRhdGUubm93KCksY29uc2VudDp0cnVlfTtkYXRhLnNlc3Npb25zLnB1c2gocyk7c2F2ZSgpO3JlbmRlcigpO2FsZXJ0KCJTZXNzw6NvIHJlZ2lzdHJhZGEuIEFnb3JhIGFicmEgbyBjb250cm9sZSByZW1vdG8uIil9OwokKCIjb3BlbldlYiIpLm9uY2xpY2s9YXN5bmMoKT0+e2NvbnN0IGlkPSQoIiNyZW1vdGVJZCIpLnZhbHVlLnRyaW0oKTtpZighZGF0YS5zZXJ2ZXJ8fCFkYXRhLmtleSl7YWxlcnQoIkNvbmZpZ3VyZSBzZXJ2aWRvciBlIGNoYXZlIHByaW1laXJvLiIpO3JldHVybn1pZighaWQpe2FsZXJ0KCJJbmZvcm1lIG8gSUQgZG8gY29tcHV0YWRvci4iKTtyZXR1cm59aWYoISQoIiNjb25zZW50IikuY2hlY2tlZCl7YWxlcnQoIkNvbmZpcm1lIGEgYXV0b3JpemHDp8OjbyBkbyBhY2Vzc28uIik7cmV0dXJufWF3YWl0IGNvcHlUZXh0KGlkKTtjb25zdCBzPWFjdGl2ZVJlY29yZCgpO2lmKHMmJnMucmVtb3RlSWQ9PT1pZCl7cy5zdGF0dXM9IndlYi1vcGVuZWQiO3Mub3BlbmVkPURhdGUubm93KCk7c2F2ZSgpO3JlbmRlcigpfXdpbmRvdy5vcGVuKCJodHRwczovL3J1c3RkZXNrLmNvbS93ZWIvIiwiX2JsYW5rIiwibm9vcGVuZXIsbm9yZWZlcnJlciIpO307CiQoIiNoZWxwQnRuIikub25jbGljaz0oKT0+YWxlcnQoIlByaW1laXJvIGltcGxhbnRlIG8gR2F0ZXdheS4gRGVwb2lzIGNvbmZpZ3VyZSBzZXJ2aWRvciArIGNoYXZlIG5vIGNsaWVudGUgV2luZG93cyBlIG5lc3RhIHRlbGEuIE8gSUQgw6kgY29waWFkbyBhdXRvbWF0aWNhbWVudGUgYW50ZXMgZGUgYWJyaXIgbyBjbGllbnRlIFdlYi4iKTsKZnVuY3Rpb24gcmVuZGVyKCl7Y29uc3QgaG9zdD0kKCIjc2Vzc2lvbnMiKTtpZighZGF0YS5zZXNzaW9ucy5sZW5ndGgpe2hvc3QuaW5uZXJIVE1MPSc8cCBjbGFzcz0ibXV0ZWQiPk5lbmh1bWEgc2Vzc8OjbyByZWdpc3RyYWRhLjwvcD4nO3JldHVybn1ob3N0LmlubmVySFRNTD0iIjtbLi4uZGF0YS5zZXNzaW9uc10ucmV2ZXJzZSgpLnNsaWNlKDAsMzApLmZvckVhY2gocz0+e2NvbnN0IGQ9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgiZGl2Iik7ZC5jbGFzc05hbWU9InNlc3Npb24iO2QuaW5uZXJIVE1MPWA8Yj4ke2VzYyhzLnNlc3Npb24pfTwvYj48ZGl2IGNsYXNzPSJtdXRlZCI+JHtlc2Mocy5yZW1vdGVJZCl9IOKAoiAke2VzYyhzLnRpY2tldHx8InNlbSBjaGFtYWRvIil9PC9kaXY+PHA+T3BlcmFkb3I6ICR7ZXNjKHMub3BlcmF0b3IpfTxicj5TdGF0dXM6IDxiPiR7ZXNjKHMuc3RhdHVzKX08L2I+PGJyPiR7bmV3IERhdGUocy5jcmVhdGVkKS50b0xvY2FsZVN0cmluZygicHQtQlIiKX08L3A+YDtjb25zdCBiPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoImJ1dHRvbiIpO2IudGV4dENvbnRlbnQ9Ik1hcmNhciBlbmNlcnJhZGEiO2IuZGlzYWJsZWQ9cy5zdGF0dXM9PT0iY2xvc2VkIjtiLm9uY2xpY2s9KCk9PntzLnN0YXR1cz0iY2xvc2VkIjtzLmNsb3NlZD1EYXRlLm5vdygpO3NhdmUoKTtyZW5kZXIoKX07ZC5hcHBlbmRDaGlsZChiKTtob3N0LmFwcGVuZENoaWxkKGQpfSl9CmZ1bmN0aW9uIGRvd25sb2FkKG5hbWUsdGV4dCx0eXBlKXtjb25zdCBhPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoImEiKTthLmhyZWY9VVJMLmNyZWF0ZU9iamVjdFVSTChuZXcgQmxvYihbdGV4dF0se3R5cGV9KSk7YS5kb3dubG9hZD1uYW1lO2EuY2xpY2soKTtzZXRUaW1lb3V0KCgpPT5VUkwucmV2b2tlT2JqZWN0VVJMKGEuaHJlZiksNzAwKX0KJCgiI2V4cG9ydEpzb24iKS5vbmNsaWNrPSgpPT5kb3dubG9hZCgidHdvc2l4LTMtcmVtb3RlLWF1ZGl0Lmpzb24iLEpTT04uc3RyaW5naWZ5KGRhdGEuc2Vzc2lvbnMsbnVsbCwyKSwiYXBwbGljYXRpb24vanNvbiIpOwokKCIjZXhwb3J0Q3N2Iikub25jbGljaz0oKT0+e2NvbnN0IHJvd3M9W1sic2Vzc2lvbiIsInJlbW90ZV9pZCIsIm9wZXJhdG9yIiwidGlja2V0Iiwic2VydmVyIiwic3RhdHVzIiwiY3JlYXRlZCIsImNsb3NlZCJdXTtkYXRhLnNlc3Npb25zLmZvckVhY2gocz0+cm93cy5wdXNoKFtzLnNlc3Npb24scy5yZW1vdGVJZCxzLm9wZXJhdG9yLHMudGlja2V0LHMuc2VydmVyLHMuc3RhdHVzLG5ldyBEYXRlKHMuY3JlYXRlZCkudG9JU09TdHJpbmcoKSxzLmNsb3NlZD9uZXcgRGF0ZShzLmNsb3NlZCkudG9JU09TdHJpbmcoKToiIl0pKTtkb3dubG9hZCgidHdvc2l4LTMtcmVtb3RlLWF1ZGl0LmNzdiIscm93cy5tYXAocj0+ci5tYXAoeD0+YCIke1N0cmluZyh4Pz8iIikucmVwbGFjZUFsbCgnIicsJyIiJyl9ImApLmpvaW4oIjsiKSkuam9pbigiXG4iKSwidGV4dC9jc3Y7Y2hhcnNldD11dGYtOCIpfTsKdXBkYXRlU3RhdGUoKTtyZW5kZXIoKTsKPC9zY3JpcHQ+CjwvYm9keT4KPC9odG1sPg==";
function openRemoteStandalone(){
  try {
    const bin=atob(TWOSIX_REMOTE_STANDALONE_B64);
    const bytes=new Uint8Array(bin.length);
    for(let i=0;i<bin.length;i++) bytes[i]=bin.charCodeAt(i);
    const html=new TextDecoder("utf-8").decode(bytes);
    const url=URL.createObjectURL(new Blob([html],{type:"text/html;charset=utf-8"}));
    location.href=url;
  } catch(e) {
    alert("Não foi possível abrir o Remote: "+e.message);
  }
}

(() => {
"use strict";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const DEFAULT={version:3,profile:{name:"Usuário",pinHash:""},prefs:{theme:"dark",brightness:100,wallpaper:"classic",randomWallpaper:false},notes:"",files:[],calendarEvents:[],remoteLogs:[],remotePrefs:{requireConsent:true,recordEvents:true},setup:false};
let state=structuredClone(DEFAULT),sessionToken="",portable=false,z=20,windows=new Map(),activeTheme="dark";
const apps={
 files:{name:"TwoSix Drive",icon:"💽",desc:"Arquivos e pastas",render:driveApp},
 writer:{name:"Writer",icon:"📝",desc:"Editor de texto",render:writerApp},
 calc:{name:"Calc",icon:"📊",desc:"Planilha",render:calcApp},
 slides:{name:"Slides",icon:"📽️",desc:"Apresentações",render:slidesApp},
 notes:{name:"Notas",icon:"🗒️",desc:"Notas rápidas",render:notesApp},
 calculator:{name:"Calculadora",icon:"🧮",desc:"Cálculos rápidos",render:calculatorApp},
 calendar:{name:"Calendário",icon:"📅",desc:"Agenda local",render:calendarApp},
 clock:{name:"Relógio",icon:"⏱️",desc:"Relógio, cronômetro e timer",render:clockApp},
 media:{name:"Mídia",icon:"🎧",desc:"Áudio e vídeo locais",render:mediaApp},
 viewer:{name:"Visualizador",icon:"🖼️",desc:"Imagens, PDF e texto",render:viewerApp},
 camera:{name:"Câmera",icon:"📷",desc:"Capturar imagem",render:cameraApp},
 recorder:{name:"Gravador",icon:"🎙️",desc:"Gravar áudio",render:recorderApp},
 clipboard:{name:"Área de transferência",icon:"📋",desc:"Copiar e colar",render:clipboardApp},
 system:{name:"Sistema",icon:"📟",desc:"Informações e armazenamento",render:systemApp},
 network:{name:"Rede",icon:"🌐",desc:"Diagnóstico de conectividade",render:networkApp},
 remote:{name:"Remote Secure",icon:"🖥️",desc:"Acesso remoto auditável",render:remoteApp},
 trash:{name:"Lixeira",icon:"🗑️",desc:"Documentos excluídos",render:trashApp},
 backup:{name:"Backup",icon:"💾",desc:"Exportar e restaurar",render:backupApp},
 security:{name:"Segurança",icon:"🛡️",desc:"Diagnóstico local",render:securityApp},
 settings:{name:"Configurações",icon:"⚙️",desc:"Perfil e aparência",render:settingsApp},
 about:{name:"Sobre",icon:"ℹ️",desc:"TwoSix 3.0",render:aboutApp}
};
function esc(s){return String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]))}
function wrap(html){const d=document.createElement("div");d.innerHTML=html;return d}
async function hashPin(pin){if(!pin)return"";if(crypto?.subtle){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(pin));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}return btoa(pin)}
async function api(path,opts={}){
 const headers={...(opts.headers||{})};
 if(sessionToken)headers["X-TwoSix-Token"]=sessionToken;
 const res=await fetch(path,{...opts,headers});
 if(!res.ok)throw new Error(await res.text());
 const ct=res.headers.get("content-type")||"";
 return ct.includes("application/json")?res.json():res.text();
}
async function loadState(){
 try{
   const sess=await api("/api/session");sessionToken=sess.token;portable=true;
   state=Object.assign(structuredClone(DEFAULT),await api("/api/state"));
 }catch{
   portable=false;
   try{state=Object.assign(structuredClone(DEFAULT),JSON.parse(localStorage.getItem("twosix.webusb")||"{}"))}catch{}
 }
}
let saveTimer;
function saveState(immediate=false){
 clearTimeout(saveTimer);
 const go=async()=>{state.updated=Date.now();if(portable){try{await api("/api/state",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(state)})}catch(e){console.error(e)}}else{localStorage.setItem("twosix.webusb",JSON.stringify(state))}};
 if(immediate)go();else saveTimer=setTimeout(go,220);
}
function applyTheme(t){activeTheme=t;let use=t;if(t==="auto")use=matchMedia("(prefers-color-scheme:light)").matches?"light":"dark";document.body.classList.toggle("light",use==="light")}
function applyBrightness(){document.documentElement.style.setProperty("--brightness",(state.prefs.brightness||100)/100)}
const WALLPAPERS=["classic","light","neon","executive","abstract"];
function chooseWallpaper(){
 let selected=state.prefs.wallpaper||"classic";
 if(state.prefs.randomWallpaper) selected=WALLPAPERS[Math.floor(Math.random()*WALLPAPERS.length)];
 return selected;
}
function applyWallpaper(name){
 WALLPAPERS.forEach(w=>document.body.classList.remove("wall-"+w));
 document.body.classList.add("wall-"+(name||"classic"));
}

async function boot(){
 await loadState();applyTheme(state.prefs.theme);applyBrightness();applyWallpaper(chooseWallpaper());
 const steps=[["Verificando ambiente portátil...",18],["Conectando ao armazenamento do pendrive...",38],["Carregando área de trabalho...",58],["Inicializando aplicativos...",78],["TwoSix pronto.",100]];
 let i=0;const t=setInterval(()=>{if(i>=steps.length){clearInterval(t);setTimeout(endBoot,200);return}$("#bootText").textContent=steps[i][0];$("#bootBar").style.width=steps[i][1]+"%";i++},230);
}
function endBoot(){$("#boot").classList.add("hidden");if(!state.setup)showSetup();else lockScreen()}
function showSetup(){$("#setup").classList.remove("hidden");$("#setupPage1").classList.remove("hidden");$("#setupPage2").classList.add("hidden")}
function lockScreen(){$("#lock").classList.remove("hidden");$("#desktop").classList.add("hidden");$("#lockUser").textContent=state.profile.name||"Usuário";$("#lockPin").classList.toggle("hidden",!state.profile.pinHash);$("#lockPin").value="";$("#lockError").textContent="";tick()}
async function unlock(){if(state.profile.pinHash){const h=await hashPin($("#lockPin").value);if(h!==state.profile.pinHash){$("#lockError").textContent="PIN incorreto.";return}}$("#lock").classList.add("hidden");showDesktop()}
function showDesktop(){$("#desktop").classList.remove("hidden");$("#startUser").textContent=state.profile.name||"Usuário";$("#storageStatus").textContent=portable?"● dados gravados no pendrive":"● modo local do navegador";$("#storageStatus").className="status "+(portable?"":"status-warn");buildStart();tick()}
function tick(){const d=new Date(),tm=d.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"});if($("#clock"))$("#clock").textContent=d.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});if($("#lockClock"))$("#lockClock").textContent=tm;if($("#quickClock"))$("#quickClock").textContent=tm}
function buildStart(){const g=$("#appGrid");g.innerHTML="";Object.entries(apps).forEach(([id,a])=>{const b=document.createElement("button");b.className="app-card";b.innerHTML=`<span>${a.icon}</span><b>${a.name}</b><small>${a.desc}</small>`;b.onclick=()=>{openApp(id);$("#startMenu").classList.add("hidden")};g.appendChild(b)})}
function bind(){
 $("#setupNext").onclick=()=>{$("#setupPage1").classList.add("hidden");$("#setupPage2").classList.remove("hidden")};
 $("#setupBack").onclick=()=>{$("#setupPage2").classList.add("hidden");$("#setupPage1").classList.remove("hidden")};
 $$(".theme-card").forEach(b=>b.onclick=()=>{$$(".theme-card").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");activeTheme=b.dataset.theme;applyTheme(activeTheme)});
 
 $$("[data-mobile-app]").forEach(b=>b.onclick=()=>{
   const id=b.dataset.mobileApp;
   if(id==="remote" && matchMedia("(max-width:720px)").matches){
     openRemoteStandalone();
     return;
   }
   openApp(id);
 });

 
 const mab=$("#mobileAppsBtn");if(mab)mab.onclick=()=>{$("#startMenu").classList.toggle("hidden")};

 $$("#setupWallpaperOptions .wall-card").forEach(b=>b.onclick=()=>{
   $$("#setupWallpaperOptions .wall-card").forEach(x=>x.classList.remove("selected"));
   b.classList.add("selected");
   state.prefs.wallpaper=b.dataset.wall;
   applyWallpaper(b.dataset.wall);
 });
 $("#setupRandomWall").onchange=e=>{state.prefs.randomWallpaper=e.target.checked};

 $("#setupFinish").onclick=async()=>{const pin=$("#setupPin").value.trim();if(pin&&!/^\d{4,12}$/.test(pin)){alert("Use PIN numérico de 4 a 12 dígitos, ou deixe vazio.");return}state.profile.name=$("#setupName").value.trim()||"Usuário";state.profile.pinHash=await hashPin(pin);state.prefs.theme=activeTheme;state.setup=true;saveState(true);$("#setup").classList.add("hidden");lockScreen()};
 $("#unlockBtn").onclick=unlock;$("#lockPin").onkeydown=e=>{if(e.key==="Enter")unlock()};
 $("#startBtn").onclick=()=>$("#startMenu").classList.toggle("hidden");$("#taskSearch").onclick=()=>{$("#startMenu").classList.remove("hidden");$("#searchApps").focus()};
 $("#trayBtn").onclick=()=>$("#quickPanel").classList.toggle("hidden");
 $("#searchApps").oninput=e=>{const v=e.target.value.toLowerCase();$$(".app-card").forEach(x=>x.hidden=!x.textContent.toLowerCase().includes(v))};
 $$("[data-app]").forEach(b=>{b.ondblclick=()=>openApp(b.dataset.app);b.onclick=()=>{if(matchMedia("(pointer:coarse)").matches)openApp(b.dataset.app)}});
 $$("[data-app-open]").forEach(b=>b.onclick=()=>openApp(b.dataset.appOpen));
 $("#lockBtn").onclick=()=>{$("#startMenu").classList.add("hidden");lockScreen()};
 $("#themeQuick").onclick=()=>{state.prefs.theme=document.body.classList.contains("light")?"dark":"light";applyTheme(state.prefs.theme);saveState()};
 $("#focusQuick").onclick=e=>e.currentTarget.classList.toggle("active");
 $("#brightness").value=state.prefs.brightness||100;$("#brightness").oninput=e=>{state.prefs.brightness=Number(e.target.value);applyBrightness();saveState()};
 $("#powerBtn").onclick=shutdownPortable;
}
async function shutdownPortable(){
 if(!confirm(portable?"Encerrar o TwoSix Portable?":"Fechar a sessão TwoSix?"))return;
 if(portable){try{await api("/api/shutdown",{method:"POST"});document.body.innerHTML='<div style="display:grid;place-items:center;height:100%;background:#07101c;color:white;font-family:Segoe UI"><div style="text-align:center"><h1>TwoSix encerrado</h1><p>Você pode fechar esta aba e remover o pendrive com segurança após o sistema operacional liberar a unidade.</p></div></div>'}catch{window.close()}}
 else window.close();
}
function openApp(id){
 if(!apps[id])return;if(windows.has(id)){const w=windows.get(id);w.hidden=false;focus(w);return}
 const w=$("#windowTemplate").content.firstElementChild.cloneNode(true);w.dataset.app=id;w.style.zIndex=++z;$(".window-title",w).textContent=`${apps[id].icon} ${apps[id].name}`;
 Promise.resolve(apps[id].render()).then(node=>{if(node?._cleanup)w._cleanup=node._cleanup;$(".window-body",w).appendChild(node)});
 $("#windowLayer").appendChild(w);windows.set(id,w);wireWindow(w,id);taskButton(id);focus(w)
}
function wireWindow(w,id){w.onpointerdown=()=>focus(w);$$(".window-controls button",w).forEach(b=>b.onclick=()=>{if(b.dataset.act==="close")closeWindow(id);if(b.dataset.act==="min")w.hidden=true;if(b.dataset.act==="max")w.classList.toggle("max")});const bar=$(".window-bar",w);let drag=null;bar.onpointerdown=e=>{if(w.classList.contains("max")||e.target.closest("button")||matchMedia("(max-width:720px)").matches)return;const r=w.getBoundingClientRect();drag={dx:e.clientX-r.left,dy:e.clientY-r.top};bar.setPointerCapture(e.pointerId)};bar.onpointermove=e=>{if(!drag)return;w.style.left=Math.max(0,e.clientX-drag.dx)+"px";w.style.top=Math.max(0,e.clientY-drag.dy-44)+"px"};bar.onpointerup=()=>drag=null}
function focus(w){$$(".window").forEach(x=>x.classList.remove("active"));w.classList.add("active");w.style.zIndex=++z}
function closeWindow(id){windows.get(id)?.remove();windows.delete(id);$(`[data-task="${id}"]`)?.remove()}
function taskButton(id){const b=document.createElement("button");b.className="task-app";b.dataset.task=id;b.textContent=`${apps[id].icon} ${apps[id].name}`;b.onclick=()=>{const w=windows.get(id);if(!w)return;w.hidden=!w.hidden;if(!w.hidden)focus(w)};$("#taskApps").appendChild(b)}
function uuid(){return (crypto.randomUUID?.()||("f"+Date.now()+Math.random()).replace(".",""))}
function activeFiles(){return state.files.filter(f=>!f.deleted).sort((a,b)=>(b.updated||0)-(a.updated||0))}
function saveFileObj(file){const now=Date.now();if(file.id){const old=state.files.find(x=>x.id===file.id);if(old){old.versions=old.versions||[];old.versions.push({time:old.updated,content:old.content});old.versions=old.versions.slice(-10);Object.assign(old,file,{updated:now,deleted:false});saveState();return old.id}}file.id=uuid();file.created=now;file.updated=now;file.deleted=false;file.versions=[];state.files.push(file);saveState();return file.id}
function filesApp(){const r=wrap(`<div class="toolbar"><button data-new>＋ Novo texto</button><button data-refresh>↻ Atualizar</button></div><div class="panel"><div class="card"><table class="files-table"><thead><tr><th>Nome</th><th>Tipo</th><th>Versões</th><th>Alterado</th><th>Ações</th></tr></thead><tbody></tbody></table></div></div>`),tb=$("tbody",r);function refresh(){tb.innerHTML="";const fs=activeFiles();if(!fs.length){tb.innerHTML='<tr><td colspan="5" class="muted">Nenhum documento salvo.</td></tr>';return}fs.forEach(f=>{const tr=document.createElement("tr");tr.innerHTML=`<td>${esc(f.name)}</td><td>${esc(f.type)}</td><td><span class="badge">${(f.versions||[]).length}</span></td><td>${new Date(f.updated).toLocaleString("pt-BR")}</td><td><button data-o>Abrir</button> <button data-d>Lixeira</button></td>`;$("[data-o]",tr).onclick=()=>openStored(f);$("[data-d]",tr).onclick=()=>{if(confirm("Mover para a lixeira?")){f.deleted=true;f.deletedAt=Date.now();saveState();refresh()}};tb.appendChild(tr)})}$("[data-new]",r).onclick=()=>openApp("writer");$("[data-refresh]",r).onclick=refresh;refresh();return r}

/* ===== TwoSix 3.0 Drive ===== */
const TSD_DB="TwoSixDrive28",TSD_STORE="entries";
let tsdDbP=null;
function tsdOpen(){
 if(tsdDbP)return tsdDbP;
 tsdDbP=new Promise((resolve,reject)=>{
   const r=indexedDB.open(TSD_DB,1);
   r.onupgradeneeded=()=>{
     const db=r.result;
     if(!db.objectStoreNames.contains(TSD_STORE)){
       const s=db.createObjectStore(TSD_STORE,{keyPath:"id"});
       s.createIndex("parent","parent",{unique:false});
       s.createIndex("deleted","deleted",{unique:false});
     }
   };
   r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);
 });
 return tsdDbP;
}
async function tsdAll(){
 const db=await tsdOpen();
 return new Promise((resolve,reject)=>{const r=db.transaction(TSD_STORE).objectStore(TSD_STORE).getAll();r.onsuccess=()=>resolve(r.result||[]);r.onerror=()=>reject(r.error)});
}
async function tsdPut(e){
 const db=await tsdOpen();e.updated=Date.now();if(!e.created)e.created=e.updated;
 return new Promise((resolve,reject)=>{const tx=db.transaction(TSD_STORE,"readwrite");tx.objectStore(TSD_STORE).put(e);tx.oncomplete=()=>resolve(e);tx.onerror=()=>reject(tx.error)});
}
async function tsdGet(id){
 const db=await tsdOpen();
 return new Promise((resolve,reject)=>{const r=db.transaction(TSD_STORE).objectStore(TSD_STORE).get(id);r.onsuccess=()=>resolve(r.result||null);r.onerror=()=>reject(r.error)});
}
async function tsdHardDelete(id){
 const db=await tsdOpen();
 return new Promise((resolve,reject)=>{const tx=db.transaction(TSD_STORE,"readwrite");tx.objectStore(TSD_STORE).delete(id);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)});
}
function tsdId(){return crypto.randomUUID?.()||("d"+Date.now()+Math.random().toString(16).slice(2))}
function tsdFmt(n){n=Number(n)||0;if(n<1024)return n+" B";if(n<1048576)return(n/1024).toFixed(1)+" KB";if(n<1073741824)return(n/1048576).toFixed(1)+" MB";return(n/1073741824).toFixed(2)+" GB"}
function tsdIcon(e){
 if(e.kind==="folder")return"📁";const t=(e.type||"").toLowerCase(),n=(e.name||"").toLowerCase();
 if(t.includes("pdf")||n.endsWith(".pdf"))return"📕";if(t.startsWith("image/"))return"🖼️";if(t.startsWith("video/"))return"🎬";if(t.startsWith("audio/"))return"🎵";
 if(/\.(doc|docx|odt|rtf|txt|html?)$/.test(n))return"📄";if(/\.(xls|xlsx|ods|csv)$/.test(n))return"📊";if(/\.(ppt|pptx|odp)$/.test(n))return"📽️";if(/\.(zip|rar|7z|tar|gz)$/.test(n))return"🗜️";return"📦"
}
async function tsdEnsureFolders(){
 const all=await tsdAll();if(all.some(x=>x.seedFolder))return;
 for(const name of["Documentos","Planilhas","Apresentações","PDFs","Imagens","Mídia","Downloads","Compartilhados"]){
   await tsdPut({id:tsdId(),kind:"folder",name,parent:"root",deleted:false,seedFolder:true});
 }
}
async function tsdSaveBlob(name,blob,parent="root",type=""){
 return tsdPut({id:tsdId(),kind:"file",name,parent,type:type||blob.type||"application/octet-stream",size:blob.size||0,blob,deleted:false});
}
async function tsdDownloadEntry(e){
 if(!e?.blob)return alert("Este item não contém arquivo binário.");
 const u=URL.createObjectURL(e.blob),a=document.createElement("a");a.href=u;a.download=e.name;a.click();setTimeout(()=>URL.revokeObjectURL(u),800)
}
async function tsdShareEntry(e){
 if(!e?.blob)return;
 const f=new File([e.blob],e.name,{type:e.type||e.blob.type});
 if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f],title:e.name})}catch{}}
 else tsdDownloadEntry(e);
}
async function tsdPreview(e){
 if(!e?.blob)return;
 const u=URL.createObjectURL(e.blob),t=e.type||"",n=e.name.toLowerCase();let inner="";
 if(t.startsWith("image/"))inner=`<img src="${u}" alt="">`;
 else if(t.startsWith("video/"))inner=`<video controls autoplay src="${u}"></video>`;
 else if(t.startsWith("audio/"))inner=`<audio controls autoplay src="${u}"></audio>`;
 else if(t.includes("pdf")||n.endsWith(".pdf"))inner=`<iframe src="${u}"></iframe>`;
 else if(t.startsWith("text/")||/\.(txt|csv|md|json|html?)$/.test(n)){const txt=await e.blob.text();inner=`<pre>${esc(txt.slice(0,100000))}</pre>`}
 else {URL.revokeObjectURL(u);return tsdDownloadEntry(e)}
 const node=wrap(`<div class="toolbar"><button data-dl>Baixar</button><button data-share>Compartilhar</button></div><div class="panel"><h3>${esc(e.name)}</h3><div class="media-stage">${inner}</div></div>`);
 $("[data-dl]",node).onclick=()=>tsdDownloadEntry(e);$("[data-share]",node).onclick=()=>tsdShareEntry(e);
 openUtilityWindow("preview-"+e.id,"Visualizar • "+e.name,node,()=>URL.revokeObjectURL(u));
}
function openUtilityWindow(key,title,node,onClose){
 if(windows.has(key)){const w=windows.get(key);w.hidden=false;focus(w);return}
 const w=$("#windowTemplate").content.firstElementChild.cloneNode(true);w.dataset.app=key;w.style.zIndex=++z;$(".window-title",w).textContent=title;$(".window-body",w).appendChild(node);
 $("#windowLayer").appendChild(w);windows.set(key,w);wireWindow(w,key);taskButtonCustom(key,title);
 if(onClose)w._cleanup=onClose;focus(w)
}
function taskButtonCustom(id,title){const b=document.createElement("button");b.className="task-app";b.dataset.task=id;b.textContent=title;b.onclick=()=>{const w=windows.get(id);if(!w)return;w.hidden=!w.hidden;if(!w.hidden)focus(w)};$("#taskApps").appendChild(b)}
const _closeWindow28=closeWindow;
closeWindow=function(id){const w=windows.get(id);try{w?._cleanup?.()}catch{};_closeWindow28(id)};

function driveApp(){
 const r=wrap(`<div class="drive-shell">
 <div class="drive-toolbar">
   <button data-up>↑</button><button data-newfolder>＋ Pasta</button><button data-import>⇧ Importar</button><button data-trash>🗑 Lixeira</button>
   <input class="grow" data-search placeholder="Pesquisar no Drive...">
   <button data-persist>Fixar armazenamento</button>
   <input data-files type="file" multiple hidden>
 </div>
 <div class="drive-crumbs" data-crumbs>Disco TwoSix</div>
 <div class="drive-content" data-content><div class="drive-empty">Carregando TwoSix Drive...</div></div>
 </div>`);
 let parent="root",query="",trash=false;
 const content=$("[data-content]",r),crumbs=$("[data-crumbs]",r),input=$("[data-files]",r);
 async function pathNames(){
   if(parent==="root")return["Disco TwoSix"];const all=await tsdAll(),map=new Map(all.map(x=>[x.id,x])),arr=[];let cur=map.get(parent),guard=0;
   while(cur&&guard++<50){arr.unshift(cur.name);cur=map.get(cur.parent)}return["Disco TwoSix",...arr];
 }
 async function usage(){
   try{const est=await navigator.storage?.estimate?.();if(!est)return"";const pct=est.quota?Math.min(100,(est.usage/est.quota)*100):0;return `<div style="min-width:170px"><small>${tsdFmt(est.usage)} usados de ${tsdFmt(est.quota)}</small><div class="meter"><span style="width:${pct}%"></span></div></div>`}catch{return""}
 }
 async function refresh(){
   await tsdEnsureFolders();const all=await tsdAll(),paths=await pathNames();crumbs.innerHTML=paths.map(esc).join(" › ")+" "+await usage();
   let list=all.filter(x=>trash?x.deleted:(!x.deleted&&x.parent===parent));
   if(query){const q=query.toLowerCase();list=all.filter(x=>!x.deleted&&(x.name||"").toLowerCase().includes(q))}
   list.sort((a,b)=>(a.kind===b.kind?(a.name||"").localeCompare(b.name||""):(a.kind==="folder"?-1:1)));
   content.innerHTML="";
   if(!list.length){content.innerHTML=`<div class="drive-empty">${trash?"Lixeira do Drive vazia.":"Nenhum item aqui."}</div>`;return}
   const grid=document.createElement("div");grid.className="drive-grid";
   list.forEach(e=>{
     const c=document.createElement("div");c.className="drive-card";
     c.innerHTML=`<div class="ico">${tsdIcon(e)}</div><div class="fname">${esc(e.name)}</div><div class="fmeta">${e.kind==="folder"?"Pasta":`${esc(e.type||"arquivo")} • ${tsdFmt(e.size)}`}<br>${new Date(e.updated||e.created).toLocaleString("pt-BR")}</div><div class="factions"></div>`;
     const a=$(".factions",c),mk=(txt,fn)=>{const b=document.createElement("button");b.textContent=txt;b.onclick=ev=>{ev.stopPropagation();fn()};a.appendChild(b)};
     if(trash){
       mk("Restaurar",async()=>{e.deleted=false;delete e.deletedAt;await tsdPut(e);refresh()});
       mk("Excluir",async()=>{if(confirm("Excluir definitivamente?")){await tsdHardDelete(e.id);refresh()}});
     }else{
       if(e.kind==="file"){mk("Abrir",()=>tsdPreview(e));mk("Baixar",()=>tsdDownloadEntry(e));mk("Compartilhar",()=>tsdShareEntry(e))}
       mk("Renomear",async()=>{const n=(prompt("Novo nome:",e.name)||"").trim();if(n){e.name=n;await tsdPut(e);refresh()}});
       mk("Mover",async()=>{const folders=all.filter(x=>x.kind==="folder"&&!x.deleted&&x.id!==e.id);const options=["root",...folders.map(x=>x.id)],labels=["Disco TwoSix",...folders.map(x=>x.name)];const answer=(prompt("Destino:\\n"+labels.map((x,i)=>`${i}: ${x}`).join("\\n"),"0")||"").trim();const ix=Number(answer);if(Number.isInteger(ix)&&options[ix]){e.parent=options[ix];await tsdPut(e);refresh()}});
       mk("Lixeira",async()=>{e.deleted=true;e.deletedAt=Date.now();await tsdPut(e);refresh()});
     }
     c.onclick=()=>{if(e.kind==="folder"&&!trash){parent=e.id;query="";$("[data-search]",r).value="";refresh()}else if(e.kind==="file"&&!trash)tsdPreview(e)};
     grid.appendChild(c)
   });
   content.appendChild(grid)
 }
 $("[data-up]",r).onclick=async()=>{if(trash){trash=false;parent="root";return refresh()}if(parent==="root")return;const e=await tsdGet(parent);parent=e?.parent||"root";refresh()};
 $("[data-newfolder]",r).onclick=async()=>{const n=(prompt("Nome da pasta:","Nova pasta")||"").trim();if(n){await tsdPut({id:tsdId(),kind:"folder",name:n,parent,deleted:false});refresh()}};
 $("[data-import]",r).onclick=()=>input.click();
 input.onchange=async()=>{for(const f of input.files)await tsdSaveBlob(f.name,f,parent,f.type);input.value="";refresh()};
 $("[data-search]",r).oninput=e=>{query=e.target.value.trim();trash=false;refresh()};
 $("[data-trash]",r).onclick=()=>{trash=!trash;query="";$("[data-search]",r).value="";refresh()};
 $("[data-persist]",r).onclick=async()=>{if(!navigator.storage?.persist)return alert("Persistência não disponível neste navegador.");const ok=await navigator.storage.persist();alert(ok?"Armazenamento persistente solicitado/ativo.":"O navegador não concedeu persistência.")};
 content.ondragover=e=>{e.preventDefault();content.classList.add("drive-drop")};content.ondragleave=()=>content.classList.remove("drive-drop");
 content.ondrop=async e=>{e.preventDefault();content.classList.remove("drive-drop");for(const f of e.dataTransfer.files)await tsdSaveBlob(f.name,f,parent,f.type);refresh()};
 refresh();return r
}

/* ===== Utility apps ===== */
function calculatorApp(){
 const r=wrap(`<div class="panel"><input class="calc-display" data-display value="0" inputmode="decimal"><div class="calc-pad"></div></div>`),d=$("[data-display]",r),pad=$(".calc-pad",r);
 const keys=["C","⌫","(",")","7","8","9","÷","4","5","6","×","1","2","3","−","0",".","=","+"];
 keys.forEach(k=>{const b=document.createElement("button");b.textContent=k;b.onclick=()=>{if(k==="C")d.value="0";else if(k==="⌫")d.value=d.value.length>1?d.value.slice(0,-1):"0";else if(k==="="){let ex=d.value.replaceAll("×","*").replaceAll("÷","/").replaceAll("−","-").replace(",",".");if(!/^[0-9+\-*/().\s]+$/.test(ex))return d.value="Erro";try{d.value=String(Function(`"use strict";return (${ex})`)())}catch{d.value="Erro"}}else{if(d.value==="0"||d.value==="Erro")d.value="";d.value+=k}};pad.appendChild(b)});
 return r
}
function calendarApp(){
 const r=wrap(`<div class="toolbar"><button data-prev>‹</button><b data-title></b><button data-next>›</button><button data-today>Hoje</button><button data-add>＋ Evento</button></div><div class="panel"><div class="calendar-grid" data-cal></div><hr style="border-color:var(--line)"><div data-events></div></div>`);
 let cur=new Date();cur.setDate(1);state.calendarEvents=Array.isArray(state.calendarEvents)?state.calendarEvents:[];
 function draw(){
   const title=cur.toLocaleDateString("pt-BR",{month:"long",year:"numeric"});$("[data-title]",r).textContent=title;
   const cal=$("[data-cal]",r);cal.innerHTML="";["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"].forEach(x=>{const h=document.createElement("div");h.className="cal-head";h.textContent=x;cal.appendChild(h)});
   for(let i=0;i<cur.getDay();i++)cal.appendChild(document.createElement("div"));
   const last=new Date(cur.getFullYear(),cur.getMonth()+1,0).getDate(),now=new Date();
   for(let n=1;n<=last;n++){const d=document.createElement("div");d.className="cal-day";if(n===now.getDate()&&cur.getMonth()===now.getMonth()&&cur.getFullYear()===now.getFullYear())d.classList.add("today");const iso=`${cur.getFullYear()}-${String(cur.getMonth()+1).padStart(2,"0")}-${String(n).padStart(2,"0")}`,evs=state.calendarEvents.filter(e=>e.date===iso);d.innerHTML=`<b>${n}</b>${evs.map(e=>`<div class="muted">• ${esc(e.title)}</div>`).join("")}`;d.onclick=()=>add(iso);cal.appendChild(d)}
   const host=$("[data-events]",r),monthly=state.calendarEvents.filter(e=>e.date.startsWith(`${cur.getFullYear()}-${String(cur.getMonth()+1).padStart(2,"0")}`)).sort((a,b)=>a.date.localeCompare(b.date));host.innerHTML=monthly.length?monthly.map(e=>`<p>${esc(e.date)} — <b>${esc(e.title)}</b></p>`).join(""):'<p class="muted">Sem eventos neste mês.</p>'
 }
 function add(date){const title=(prompt("Evento:")||"").trim();if(!title)return;state.calendarEvents.push({id:uuid(),date,title});saveState();draw()}
 $("[data-prev]",r).onclick=()=>{cur.setMonth(cur.getMonth()-1);draw()};$("[data-next]",r).onclick=()=>{cur.setMonth(cur.getMonth()+1);draw()};$("[data-today]",r).onclick=()=>{cur=new Date();cur.setDate(1);draw()};$("[data-add]",r).onclick=()=>add(new Date().toISOString().slice(0,10));draw();return r
}
function clockApp(){
 const r=wrap(`<div class="panel"><div class="big-clock" data-now></div><div class="utility-grid"><div class="card"><h3>Cronômetro</h3><div class="timer-display" data-sw>00:00.0</div><p><button data-swstart>Iniciar/Pausar</button> <button data-swreset>Zerar</button></p></div><div class="card"><h3>Timer</h3><input data-min type="number" min="0" value="5"> minutos <div class="timer-display" data-timer>05:00</div><p><button data-tstart>Iniciar/Pausar</button> <button data-treset>Reiniciar</button></p></div></div></div>`);
 let sw=0,swRun=false,last=performance.now(),timer=300,tRun=false;
 function fmt(s,tenths=false){const m=Math.floor(s/60),sec=Math.floor(s%60),t=Math.floor((s%1)*10);return `${String(m).padStart(2,"0")}:${String(sec).padStart(2,"0")}${tenths?"."+t:""}`}
 const iv=setInterval(()=>{const now=performance.now();if(swRun)sw+=(now-last)/1000;if(tRun){timer=Math.max(0,timer-(now-last)/1000);if(timer===0){tRun=false;try{navigator.vibrate?.([200,100,200])}catch{};alert("Timer concluído.")}}last=now;$("[data-now]",r).textContent=new Date().toLocaleTimeString("pt-BR");$("[data-sw]",r).textContent=fmt(sw,true);$("[data-timer]",r).textContent=fmt(timer)},100);
 r._cleanup=()=>clearInterval(iv);$("[data-swstart]",r).onclick=()=>swRun=!swRun;$("[data-swreset]",r).onclick=()=>{sw=0;swRun=false};$("[data-tstart]",r).onclick=()=>tRun=!tRun;$("[data-treset]",r).onclick=()=>{timer=Math.max(0,Number($("[data-min]",r).value)||0)*60;tRun=false};return r
}
function mediaApp(){
 const r=wrap(`<div class="toolbar"><button data-open>Selecionar mídia</button><input data-file type="file" accept="audio/*,video/*" hidden></div><div class="panel"><div class="media-stage" data-stage><p class="muted">Selecione um áudio ou vídeo do dispositivo.</p></div></div>`),inp=$("[data-file]",r),stage=$("[data-stage]",r);let url="";
 $("[data-open]",r).onclick=()=>inp.click();inp.onchange=()=>{const f=inp.files[0];if(!f)return;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(f);stage.innerHTML=f.type.startsWith("video/")?`<video src="${url}" controls autoplay></video>`:`<audio src="${url}" controls autoplay></audio>`};r._cleanup=()=>{if(url)URL.revokeObjectURL(url)};return r
}
function viewerApp(){
 const r=wrap(`<div class="toolbar"><button data-open>Abrir arquivo</button><button data-drive>Abrir TwoSix Drive</button><input data-file type="file" accept="image/*,.pdf,text/*,.txt,.csv,.json,.md" hidden></div><div class="panel"><div class="media-stage" data-stage><p class="muted">Visualizador de imagens, PDF e texto.</p></div></div>`),inp=$("[data-file]",r),stage=$("[data-stage]",r);let url="";
 $("[data-open]",r).onclick=()=>inp.click();$("[data-drive]",r).onclick=()=>openApp("files");
 inp.onchange=async()=>{const f=inp.files[0];if(!f)return;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(f);if(f.type.startsWith("image/"))stage.innerHTML=`<img src="${url}">`;else if(f.type.includes("pdf")||f.name.toLowerCase().endsWith(".pdf"))stage.innerHTML=`<iframe src="${url}"></iframe>`;else stage.innerHTML=`<pre>${esc((await f.text()).slice(0,100000))}</pre>`};r._cleanup=()=>{if(url)URL.revokeObjectURL(url)};return r
}
function cameraApp(){
 const r=wrap(`<div class="toolbar"><button data-start>Ativar câmera</button><button data-shot>Capturar no Drive</button><button data-switch>Trocar câmera</button></div><div class="panel"><video class="camera-preview" data-video autoplay playsinline muted></video><canvas data-canvas hidden></canvas><p class="muted">Câmera requer permissão e, em muitos navegadores, HTTPS.</p></div>`),v=$("[data-video]",r),c=$("[data-canvas]",r);let stream=null,facing="environment";
 async function start(){try{stream?.getTracks().forEach(t=>t.stop());stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:facing},audio:false});v.srcObject=stream}catch(e){alert("Não foi possível acessar a câmera: "+e.message)}}
 $("[data-start]",r).onclick=start;$("[data-switch]",r).onclick=()=>{facing=facing==="environment"?"user":"environment";start()};$("[data-shot]",r).onclick=()=>{if(!stream)return alert("Ative a câmera primeiro.");c.width=v.videoWidth||1280;c.height=v.videoHeight||720;c.getContext("2d").drawImage(v,0,0,c.width,c.height);c.toBlob(async blob=>{if(!blob)return;await tsdSaveBlob(`Foto-${new Date().toISOString().replaceAll(":","-")}.jpg`,blob,"root","image/jpeg");alert("Foto salva no TwoSix Drive.")},"image/jpeg",.9)};r._cleanup=()=>stream?.getTracks().forEach(t=>t.stop());return r
}
function recorderApp(){
 const r=wrap(`<div class="panel"><h2>Gravador de áudio</h2><p><button data-start>● Gravar</button> <button data-stop disabled>■ Parar e salvar no Drive</button></p><div data-status class="muted">Pronto.</div><audio data-audio controls></audio><p class="muted">Requer permissão de microfone e geralmente HTTPS.</p></div>`);let rec=null,stream=null,chunks=[],url="";
 $("[data-start]",r).onclick=async()=>{try{stream=await navigator.mediaDevices.getUserMedia({audio:true});chunks=[];rec=new MediaRecorder(stream);rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};rec.onstop=async()=>{const blob=new Blob(chunks,{type:rec.mimeType||"audio/webm"});if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(blob);$("[data-audio]",r).src=url;await tsdSaveBlob(`Audio-${new Date().toISOString().replaceAll(":","-")}.webm`,blob,"root",blob.type);$("[data-status]",r).textContent="Gravação salva no TwoSix Drive.";stream?.getTracks().forEach(t=>t.stop())};rec.start();$("[data-status]",r).textContent="Gravando...";$("[data-start]",r).disabled=true;$("[data-stop]",r).disabled=false}catch(e){alert("Microfone indisponível: "+e.message)}};
 $("[data-stop]",r).onclick=()=>{if(rec?.state==="recording")rec.stop();$("[data-start]",r).disabled=false;$("[data-stop]",r).disabled=true};r._cleanup=()=>{try{if(rec?.state==="recording")rec.stop()}catch{};stream?.getTracks().forEach(t=>t.stop());if(url)URL.revokeObjectURL(url)};return r
}
function clipboardApp(){
 const r=wrap(`<div class="panel"><h2>Área de transferência</h2><textarea data-text style="width:100%;height:220px;background:#06101b;color:var(--text);border:1px solid var(--line);border-radius:12px;padding:12px"></textarea><p><button data-read>Colar do sistema</button> <button data-write>Copiar para o sistema</button> <button data-clear>Limpar</button></p><p class="muted">Leitura/escrita direta depende de HTTPS e das permissões do navegador.</p></div>`),t=$("[data-text]",r);
 $("[data-read]",r).onclick=async()=>{try{t.value=await navigator.clipboard.readText()}catch{alert("O navegador não permitiu ler a área de transferência.")}};$("[data-write]",r).onclick=async()=>{try{await navigator.clipboard.writeText(t.value);alert("Copiado.")}catch{t.select();document.execCommand("copy");alert("Tentativa de cópia concluída.")}};$("[data-clear]",r).onclick=()=>t.value="";return r
}
async function systemApp(){
 const r=wrap(`<div class="panel"><h2>Informações do sistema</h2><div class="sys-kv" data-kv></div><hr style="border-color:var(--line)"><div data-storage></div><p><button data-persist>Solicitar armazenamento persistente</button> <button data-refresh>Atualizar</button></p></div>`);
 async function draw(){const est=await navigator.storage?.estimate?.().catch?.(()=>null),kv=[["Plataforma",navigator.userAgentData?.platform||navigator.platform||"n/d"],["Navegador",navigator.userAgent],["CPU lógica",navigator.hardwareConcurrency||"n/d"],["Memória aprox.",navigator.deviceMemory?`${navigator.deviceMemory} GB`:"n/d"],["Tela",`${screen.width} × ${screen.height}`],["Online",navigator.onLine?"Sim":"Não"],["Contexto seguro",window.isSecureContext?"Sim":"Não"],["Service Worker","serviceWorker" in navigator?"Disponível":"Não"],["IndexedDB",("indexedDB" in window)?"Disponível":"Não"]];$("[data-kv]",r).innerHTML=kv.map(([a,b])=>`<div>${esc(a)}</div><div>${esc(b)}</div>`).join("");if(est){const pct=est.quota?(est.usage/est.quota*100):0;$("[data-storage]",r).innerHTML=`<h3>Armazenamento do navegador</h3><p>${tsdFmt(est.usage)} usados de aproximadamente ${tsdFmt(est.quota)}</p><div class="meter"><span style="width:${Math.min(100,pct)}%"></span></div>`}else $("[data-storage]",r).innerHTML='<p class="muted">Estimativa de armazenamento indisponível.</p>'}
 $("[data-persist]",r).onclick=async()=>{if(!navigator.storage?.persist)return alert("API indisponível.");alert(await navigator.storage.persist()?"Persistência concedida/ativa.":"Persistência não concedida.")};$("[data-refresh]",r).onclick=draw;draw();return r
}
function networkApp(){
 const r=wrap(`<div class="panel"><h2>Rede e conectividade</h2><div class="utility-grid"><div class="card"><h3>Estado</h3><div data-state></div></div><div class="card"><h3>Teste do TwoSix</h3><p><button data-test>Testar acesso à origem atual</button></p><div data-result class="muted"></div></div></div><p class="muted">Por segurança, o navegador não oferece ping ICMP, varredura de portas ou configuração direta da placa de rede. O TwoSix não simula essas funções.</p></div>`);
 function stateNet(){const c=navigator.connection||navigator.mozConnection||navigator.webkitConnection;$("[data-state]",r).innerHTML=`<p>Online: <b>${navigator.onLine?"SIM":"NÃO"}</b></p><p>Tipo: <b>${esc(c?.effectiveType||c?.type||"não informado")}</b></p><p>Downlink estimado: <b>${c?.downlink?c.downlink+" Mbps":"n/d"}</b></p>`}
 $("[data-test]",r).onclick=async()=>{const out=$("[data-result]",r),t=performance.now();if(!/^https?:$/.test(location.protocol)){out.textContent="Teste HTTP indisponível quando aberto como arquivo local.";return}try{await fetch(location.href,{cache:"no-store",method:"GET"});out.textContent=`Origem respondeu em ~${Math.round(performance.now()-t)} ms.`}catch(e){out.textContent="Falha: "+e.message}};window.addEventListener("online",stateNet);window.addEventListener("offline",stateNet);stateNet();return r
}

function writerApp(){const r=wrap(`<div class="toolbar"><button data-save>💾 Salvar</button><button data-saveas>Salvar como</button><button data-b><b>B</b></button><button data-i><i>I</i></button><button data-u><u>U</u></button><button data-h>H1</button><button data-list>• Lista</button><button data-print>🖨 PDF</button><label><button type="button">Abrir TXT/HTML</button><input data-open type="file" accept=".txt,.html" hidden></label></div><div class="editor" contenteditable="true" spellcheck="true"><h1>Documento sem título</h1><p>Comece a escrever...</p></div>`);r.dataset.fileId="";const ed=$(".editor",r),cmd=(c,v=null)=>{ed.focus();document.execCommand(c,false,v)};$("[data-b]",r).onclick=()=>cmd("bold");$("[data-i]",r).onclick=()=>cmd("italic");$("[data-u]",r).onclick=()=>cmd("underline");$("[data-h]",r).onclick=()=>cmd("formatBlock","h1");$("[data-list]",r).onclick=()=>cmd("insertUnorderedList");const saveDoc=(forceNew=false)=>{let id=forceNew?"":r.dataset.fileId,old=id?state.files.find(x=>x.id===id):null,name=old?.name||(prompt("Nome do documento:","Documento TwoSix")||"").trim();if(!name)return;r.dataset.fileId=saveFileObj({id:old?.id||"",name,type:"writer",content:ed.innerHTML});alert("Documento salvo no TwoSix.")};$("[data-save]",r).onclick=()=>saveDoc(false);$("[data-saveas]",r).onclick=()=>{r.dataset.fileId="";saveDoc(true)};$("[data-print]",r).onclick=()=>printHtml(ed.innerHTML,"TwoSix Writer");const inp=$("[data-open]",r);r.querySelector("label button").onclick=()=>inp.click();inp.onchange=async e=>{const f=e.target.files[0];if(!f)return;const t=await f.text();ed.innerHTML=f.name.toLowerCase().endsWith(".html")?sanitize(t):`<pre>${esc(t)}</pre>`;r.dataset.fileId="";e.target.value=""};return r}
function calcApp(){const r=wrap(`<div class="toolbar"><button data-save>💾 Salvar</button><button data-csv>⇩ CSV</button><button data-clear>Limpar</button><span class="muted">=A1+B1 • =SUM(A1:A5)</span></div><div class="panel"><div class="sheet"><table><thead><tr><th>#</th></tr></thead><tbody></tbody></table></div></div>`);r.dataset.fileId="";const table=$("table",r),head=$("thead tr",r),body=$("tbody",r);for(let c=0;c<12;c++){const th=document.createElement("th");th.textContent=String.fromCharCode(65+c);head.appendChild(th)}for(let rr=1;rr<=30;rr++){const tr=document.createElement("tr"),th=document.createElement("th");th.textContent=rr;tr.appendChild(th);for(let c=0;c<12;c++){const td=document.createElement("td");td.contentEditable="true";td.dataset.cell=String.fromCharCode(65+c)+rr;tr.appendChild(td)}body.appendChild(tr)}table.addEventListener("focusout",e=>{if(e.target.matches("td"))recalc(table)});$("[data-clear]",r).onclick=()=>{if(confirm("Limpar planilha?"))$$("td",table).forEach(td=>{td.textContent="";delete td.dataset.raw})};$("[data-save]",r).onclick=()=>{const old=state.files.find(x=>x.id===r.dataset.fileId),name=old?.name||(prompt("Nome da planilha:","Planilha TwoSix")||"").trim();if(!name)return;const content={};$$("td",table).forEach(td=>{const v=td.dataset.raw??td.textContent;if(v)content[td.dataset.cell]=v});r.dataset.fileId=saveFileObj({id:old?.id||"",name,type:"calc",content});alert("Planilha salva.")};$("[data-csv]",r).onclick=()=>download("planilha.csv",$$("tbody tr",table).map(tr=>$$("td",tr).map(td=>`"${String(td.dataset.raw??td.textContent).replaceAll('"','""')}"`).join(";")).join("\n"),"text/csv;charset=utf-8");return r}
function recalc(table){const get=ref=>Number($(`[data-cell="${ref}"]`,table)?.dataset.raw??$(`[data-cell="${ref}"]`,table)?.textContent.replace(",",".")??0)||0;$$("td",table).forEach(td=>{const raw=td.dataset.raw??td.textContent.trim();if(!raw.startsWith("=")){td.dataset.raw=raw;return}td.dataset.raw=raw;try{let ex=raw.slice(1).toUpperCase();ex=ex.replace(/SUM\(([A-L]\d+):([A-L]\d+)\)/g,(_,a,b)=>{let s=0,ca=a.charCodeAt(0),cb=b.charCodeAt(0),ra=parseInt(a.slice(1)),rb=parseInt(b.slice(1));for(let c=Math.min(ca,cb);c<=Math.max(ca,cb);c++)for(let rr=Math.min(ra,rb);rr<=Math.max(ra,rb);rr++)s+=get(String.fromCharCode(c)+rr);return s});ex=ex.replace(/[A-L]\d+/g,m=>get(m));if(!/^[0-9+\-*/().\s]+$/.test(ex))throw 0;td.textContent=String(Function(`"use strict";return (${ex})`)())}catch{td.textContent="#ERRO"}})}
function slidesApp(){const r=wrap(`<div class="toolbar"><button data-save>💾 Salvar</button><button data-add>＋ Slide</button><button data-del>Excluir slide</button><button data-print>🖨 PDF</button></div><div class="slide-layout"><aside class="slide-list"></aside><div class="slide-work"><div class="slide" contenteditable="true"><h1>Título da apresentação</h1><p>Conteúdo principal.</p></div></div></div>`);r.dataset.fileId="";let slides=[`<h1>Título da apresentação</h1><p>Conteúdo principal.</p>`],idx=0;const canvas=$(".slide",r),list=$(".slide-list",r);function sync(){slides[idx]=canvas.innerHTML}function render(){list.innerHTML="";slides.forEach((s,i)=>{const b=document.createElement("button");b.className="slide-thumb"+(i===idx?" active":"");b.innerHTML=s;b.onclick=()=>{sync();idx=i;canvas.innerHTML=slides[idx];render()};list.appendChild(b)})}canvas.oninput=()=>{slides[idx]=canvas.innerHTML;render()};$("[data-add]",r).onclick=()=>{sync();slides.push("<h1>Novo slide</h1><p>Conteúdo...</p>");idx=slides.length-1;canvas.innerHTML=slides[idx];render()};$("[data-del]",r).onclick=()=>{if(slides.length===1){alert("A apresentação precisa ter pelo menos um slide.");return}slides.splice(idx,1);idx=Math.max(0,idx-1);canvas.innerHTML=slides[idx];render()};$("[data-save]",r).onclick=()=>{sync();const old=state.files.find(x=>x.id===r.dataset.fileId),name=old?.name||(prompt("Nome da apresentação:","Apresentação TwoSix")||"").trim();if(!name)return;r.dataset.fileId=saveFileObj({id:old?.id||"",name,type:"slides",content:slides});alert("Apresentação salva.")};$("[data-print]",r).onclick=()=>{sync();printHtml(slides.map(x=>`<section style="page-break-after:always;min-height:90vh">${x}</section>`).join(""),"TwoSix Slides")};r._setSlides=(arr)=>{slides=Array.isArray(arr)&&arr.length?arr:[slides[0]];idx=0;canvas.innerHTML=slides[0];render()};render();return r}
function notesApp(){const r=wrap(`<textarea class="notes-area" placeholder="Suas notas..."></textarea>`),t=$("textarea",r);t.value=state.notes||"";t.oninput=()=>{state.notes=t.value;saveState()};return r}
function trashApp(){const r=wrap(`<div class="toolbar"><button data-empty>Esvaziar lixeira</button></div><div class="panel"><div class="card"><table class="files-table"><thead><tr><th>Nome</th><th>Excluído</th><th>Ações</th></tr></thead><tbody></tbody></table></div></div>`),tb=$("tbody",r);function refresh(){tb.innerHTML="";const fs=state.files.filter(f=>f.deleted);if(!fs.length){tb.innerHTML='<tr><td colspan="3" class="muted">Lixeira vazia.</td></tr>';return}fs.forEach(f=>{const tr=document.createElement("tr");tr.innerHTML=`<td>${esc(f.name)}</td><td>${new Date(f.deletedAt||Date.now()).toLocaleString("pt-BR")}</td><td><button data-r>Restaurar</button> <button data-x>Excluir</button></td>`;$("[data-r]",tr).onclick=()=>{f.deleted=false;delete f.deletedAt;saveState();refresh()};$("[data-x]",tr).onclick=()=>{if(confirm("Excluir definitivamente?")){state.files=state.files.filter(x=>x.id!==f.id);saveState();refresh()}};tb.appendChild(tr)})}$("[data-empty]",r).onclick=()=>{if(confirm("Esvaziar lixeira?")){state.files=state.files.filter(f=>!f.deleted);saveState();refresh()}};refresh();return r}
function backupApp(){const r=wrap(`<div class="panel"><h2>Backup e restauração</h2><div class="settings-grid"><div class="setting"><h3>Exportar</h3><p>Gera um arquivo JSON com perfil, notas e documentos.</p><button data-export>Baixar backup</button></div><div class="setting"><h3>Importar</h3><p>Restaura um backup TwoSix.</p><label><button type="button" data-importbtn>Selecionar backup</button><input data-import type="file" accept=".json" hidden></label></div><div class="setting"><h3>Armazenamento</h3><p class="${portable?"status-ok":"status-warn"}">${portable?"Modo USB persistente ativo.":"Fallback do navegador ativo."}</p></div></div></div>`);$("[data-export]",r).onclick=()=>download("twosix-webusb-backup.json",JSON.stringify(state,null,2),"application/json");$("[data-importbtn]",r).onclick=()=>$("[data-import]",r).click();$("[data-import]",r).onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const x=JSON.parse(await f.text());if(!x||typeof x!=="object"||!Array.isArray(x.files))throw 0;state=Object.assign(structuredClone(DEFAULT),x);saveState(true);alert("Backup restaurado. A página será recarregada.");location.reload()}catch{alert("Backup inválido.")}};return r}

function remoteSessionId(){
 const d=new Date(),pad=n=>String(n).padStart(2,"0");
 return `TSR-${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}-${Math.floor(Math.random()*900+100)}`;
}
function remoteEvent(session,type,detail=""){
 session.events=session.events||[];
 session.events.push({time:Date.now(),type,detail});
 session.updated=Date.now();
 saveState();
}
function csvCell(v){return `"${String(v??"").replaceAll('"','""')}"`}
function remoteApp(){
 const r=wrap(`<div class="panel">
   <h2>TwoSix Remote Secure</h2>
   <div class="card">
     <p><b>Modo 2.4:</b> console de suporte remoto com consentimento explícito e trilha de auditoria.</p>
     <p class="muted">O controle remoto é entregue pela Assistência Remota nativa do Windows. O TwoSix não instala acesso oculto e não habilita RDP automaticamente.</p>
   </div>
   <div class="settings-grid" style="margin-top:12px">
     <div class="setting">
       <h3>Nova sessão</h3>
       <label>Operador<input data-op placeholder="Nome do operador" value="${esc(state.profile.name||"")}"></label>
       <p><label>Computador / ativo<input data-target placeholder="Ex.: PC-ADM-027"></label></p>
       <p><label>Chamado / justificativa<input data-ticket placeholder="Ex.: INC-2026-1042"></label></p>
       <p><label><input data-consent type="checkbox" checked> Exigir consentimento do usuário remoto</label></p>
       <button data-create class="primary">Registrar solicitação</button>
     </div>
     <div class="setting">
       <h3>Acesso Windows</h3>
       <p>1. No computador remoto, execute:</p>
       <code>remote\\ALVO_WINDOWS\\ABRIR_ASSISTENCIA_REMOTA.bat</code>
       <p>2. No computador do operador, execute:</p>
       <code>remote\\OPERADOR_WINDOWS\\ABRIR_ASSISTENCIA_OPERADOR.bat</code>
       <p class="muted">Em rede corporativa com política de Offer Remote Assistance, há também um iniciador específico.</p>
     </div>
   </div>
   <div class="card" style="margin-top:12px">
     <div class="toolbar" style="position:static;margin:-14px -14px 12px">
       <button data-exportjson>Exportar auditoria JSON</button>
       <button data-exportcsv>Exportar auditoria CSV</button>
       <button data-refresh>↻ Atualizar</button>
     </div>
     <div data-sessions></div>
   </div>
 </div>`);
 const host=$("[data-sessions]",r);
 function sessions(){state.remoteLogs=Array.isArray(state.remoteLogs)?state.remoteLogs:[];return state.remoteLogs.slice().sort((a,b)=>(b.created||0)-(a.created||0))}
 function render(){
   const list=sessions();
   if(!list.length){host.innerHTML='<p class="muted">Nenhuma sessão remota registrada.</p>';return}
   host.innerHTML="";
   list.forEach(s=>{
     const d=document.createElement("div");d.className="setting";d.style.marginBottom="10px";
     const statusLabel={requested:"Solicitada",consented:"Consentimento registrado",active:"Em atendimento",closed:"Encerrada",cancelled:"Cancelada"}[s.status]||s.status;
     d.innerHTML=`<div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap">
       <div><b>${esc(s.id)}</b><div class="muted">${esc(s.target)} • ${esc(s.ticket||"sem chamado")}</div></div>
       <span class="badge">${esc(statusLabel)}</span>
     </div>
     <p>Operador: <b>${esc(s.operator)}</b> • Criada: ${new Date(s.created).toLocaleString("pt-BR")}</p>
     <p>Consentimento obrigatório: <b>${s.requireConsent?"SIM":"NÃO"}</b></p>
     <div data-actions></div>
     <details style="margin-top:10px"><summary>Eventos (${(s.events||[]).length})</summary><div data-events></div></details>`;
     const actions=$("[data-actions]",d);
     function btn(label,fn,disabled=false){const b=document.createElement("button");b.textContent=label;b.disabled=disabled;b.style.margin="3px";b.onclick=fn;actions.appendChild(b)}
     btn("Consentimento concedido",()=>{if(s.status==="closed"||s.status==="cancelled")return;s.status="consented";s.consentAt=Date.now();remoteEvent(s,"CONSENT","Usuário remoto autorizou a sessão.");render()},!s.requireConsent||["closed","cancelled"].includes(s.status));
     btn("Iniciar atendimento",()=>{if(s.requireConsent&&!s.consentAt){alert("Registre primeiro o consentimento do usuário remoto.");return}s.status="active";s.startedAt=Date.now();remoteEvent(s,"START","Atendimento remoto iniciado.");render()},["active","closed","cancelled"].includes(s.status));
     btn("Encerrar",()=>{if(!["active","consented","requested"].includes(s.status))return;s.status="closed";s.closedAt=Date.now();remoteEvent(s,"END","Sessão encerrada pelo operador.");render()},s.status==="closed"||s.status==="cancelled");
     btn("Cancelar",()=>{if(s.status==="closed"||s.status==="cancelled")return;s.status="cancelled";s.closedAt=Date.now();remoteEvent(s,"CANCEL","Sessão cancelada.");render()},s.status==="closed"||s.status==="cancelled");
     const ev=$("[data-events]",d);ev.innerHTML=(s.events||[]).map(e=>`<p><small>${new Date(e.time).toLocaleString("pt-BR")} — <b>${esc(e.type)}</b> — ${esc(e.detail)}</small></p>`).join("")||'<p class="muted">Sem eventos.</p>';
     host.appendChild(d);
   });
 }
 $("[data-create]",r).onclick=()=>{
   const operator=$("[data-op]",r).value.trim(),target=$("[data-target]",r).value.trim(),ticket=$("[data-ticket]",r).value.trim(),requireConsent=$("[data-consent]",r).checked;
   if(!operator||!target){alert("Informe operador e computador/ativo.");return}
   if(!requireConsent){if(!confirm("A versão 2.4 foi projetada para consentimento explícito. Deseja registrar a sessão sem essa exigência?"))return}
   const s={id:remoteSessionId(),operator,target,ticket,requireConsent,status:"requested",created:Date.now(),events:[]};
   state.remoteLogs=state.remoteLogs||[];state.remoteLogs.push(s);remoteEvent(s,"REQUEST","Solicitação de suporte remoto registrada.");render();
 };
 $("[data-refresh]",r).onclick=render;
 $("[data-exportjson]",r).onclick=()=>download(`twosix-remote-audit-${Date.now()}.json`,JSON.stringify({product:"TwoSix 3.0 Remote Real",exportedAt:Date.now(),sessions:state.remoteLogs||[]},null,2),"application/json");
 $("[data-exportcsv]",r).onclick=()=>{
   const rows=[["session_id","operator","target","ticket","status","require_consent","created","consent_at","started_at","closed_at"]];
   (state.remoteLogs||[]).forEach(s=>rows.push([s.id,s.operator,s.target,s.ticket,s.status,s.requireConsent,new Date(s.created).toISOString(),s.consentAt?new Date(s.consentAt).toISOString():"",s.startedAt?new Date(s.startedAt).toISOString():"",s.closedAt?new Date(s.closedAt).toISOString():""]));
   download(`twosix-remote-audit-${Date.now()}.csv`,rows.map(row=>row.map(csvCell).join(";")).join("\n"),"text/csv;charset=utf-8");
 };
 render();return r
}

function settingsApp(){const r=wrap(`<div class="panel"><h2>Configurações</h2><div class="settings-grid"><div class="setting"><h3>Perfil</h3><label>Nome<input data-name value="${esc(state.profile.name||"Usuário")}"></label><p><label>Novo PIN<input data-pin type="password" inputmode="numeric" placeholder="Opcional"></label></p><button data-profile>Salvar</button></div><div class="setting"><h3>Tema</h3><select data-theme><option value="dark">Escuro</option><option value="light">Claro</option><option value="auto">Automático</option></select></div><div class="setting"><h3>Brilho</h3><input data-bright type="range" min="70" max="115" value="${state.prefs.brightness||100}"></div><div class="setting"><h3>Tela inicial</h3>
<div class="wallpaper-grid-settings">
<button class="wall-card" data-wset="classic"><img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxOTIwIiBoZWlnaHQ9IjEwODAiIHZpZXdCb3g9IjAgMCAxOTIwIDEwODAiPgo8ZGVmcz4KIDxsaW5lYXJHcmFkaWVudCBpZD0iYmciIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBzdG9wLWNvbG9yPSIjMDcxMTFmIi8+PHN0b3Agb2Zmc2V0PSIuNiIgc3RvcC1jb2xvcj0iIzBkMjg1MCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzA3MTUyMiIvPjwvbGluZWFyR3JhZGllbnQ+CiA8cmFkaWFsR3JhZGllbnQgaWQ9ImciPjxzdG9wIHN0b3AtY29sb3I9IiMyYjdjZmYiIHN0b3Atb3BhY2l0eT0iLjQ4Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMmI3Y2ZmIiBzdG9wLW9wYWNpdHk9IjAiLz48L3JhZGlhbEdyYWRpZW50Pgo8L2RlZnM+CjxyZWN0IHdpZHRoPSIxOTIwIiBoZWlnaHQ9IjEwODAiIGZpbGw9InVybCgjYmcpIi8+CjxjaXJjbGUgY3g9IjQwMCIgY3k9IjI0MCIgcj0iNTIwIiBmaWxsPSJ1cmwoI2cpIi8+CjxjaXJjbGUgY3g9IjE1NTAiIGN5PSI4ODAiIHI9IjQyMCIgZmlsbD0idXJsKCNnKSIgb3BhY2l0eT0iLjQ1Ii8+CjxwYXRoIGQ9Ik0wIDc5MCBDMzYwIDcwMCA2MDAgOTAwIDk2MCA4MjAgUzE1MDAgNjUwIDE5MjAgNzcwIEwxOTIwIDEwODAgTDAgMTA4MFoiIGZpbGw9IiMwYTFlMzgiIG9wYWNpdHk9Ii43MiIvPgo8L3N2Zz4=" alt=""><span>Clássica</span></button>
<button class="wall-card" data-wset="light"><img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxOTIwIiBoZWlnaHQ9IjEwODAiIHZpZXdCb3g9IjAgMCAxOTIwIDEwODAiPgo8ZGVmcz4KIDxsaW5lYXJHcmFkaWVudCBpZD0iYmciIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBzdG9wLWNvbG9yPSIjZWVmNWZiIi8+PHN0b3Agb2Zmc2V0PSIuNTUiIHN0b3AtY29sb3I9IiNkZmVhZjciLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNjZGRkZWYiLz48L2xpbmVhckdyYWRpZW50Pgo8L2RlZnM+CjxyZWN0IHdpZHRoPSIxOTIwIiBoZWlnaHQ9IjEwODAiIGZpbGw9InVybCgjYmcpIi8+CjxjaXJjbGUgY3g9IjI4MCIgY3k9IjE4MCIgcj0iMzYwIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIuNjgiLz4KPGNpcmNsZSBjeD0iMTY0MCIgY3k9Ijg2MCIgcj0iNDIwIiBmaWxsPSIjYjlkNWYyIiBvcGFjaXR5PSIuNTUiLz4KPHBhdGggZD0iTTAgODIwIFE0MjAgNjgwIDg2MCA4MjAgVDE5MjAgNzgwIEwxOTIwIDEwODAgTDAgMTA4MFoiIGZpbGw9IiNkNmU2ZjUiLz4KPC9zdmc+" alt=""><span>Clara</span></button>
<button class="wall-card" data-wset="neon"><img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxOTIwIiBoZWlnaHQ9IjEwODAiIHZpZXdCb3g9IjAgMCAxOTIwIDEwODAiPgo8ZGVmcz4KIDxsaW5lYXJHcmFkaWVudCBpZD0iYmciIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBzdG9wLWNvbG9yPSIjMDMwNzEyIi8+PHN0b3Agb2Zmc2V0PSIuNSIgc3RvcC1jb2xvcj0iIzA4MTUyYiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzA1MDkxMyIvPjwvbGluZWFyR3JhZGllbnQ+CiA8bGluZWFyR3JhZGllbnQgaWQ9ImxpbmUiIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIwIj48c3RvcCBzdG9wLWNvbG9yPSIjMDlkN2ZmIi8+PHN0b3Agb2Zmc2V0PSIuNSIgc3RvcC1jb2xvcj0iIzBiNWNmZiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzdkNWNmZiIvPjwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPHJlY3Qgd2lkdGg9IjE5MjAiIGhlaWdodD0iMTA4MCIgZmlsbD0idXJsKCNiZykiLz4KPGcgb3BhY2l0eT0iLjE3IiBzdHJva2U9InVybCgjbGluZSkiIGZpbGw9Im5vbmUiPgogPHBhdGggZD0iTTAgMTgwIEgxOTIwIi8+PHBhdGggZD0iTTAgMzYwIEgxOTIwIi8+PHBhdGggZD0iTTAgNTQwIEgxOTIwIi8+PHBhdGggZD0iTTAgNzIwIEgxOTIwIi8+PHBhdGggZD0iTTAgOTAwIEgxOTIwIi8+CiA8cGF0aCBkPSJNMjQwIDAgVjEwODAiLz48cGF0aCBkPSJNNDgwIDAgVjEwODAiLz48cGF0aCBkPSJNNzIwIDAgVjEwODAiLz48cGF0aCBkPSJNOTYwIDAgVjEwODAiLz48cGF0aCBkPSJNMTIwMCAwIFYxMDgwIi8+PHBhdGggZD0iTTE0NDAgMCBWMTA4MCIvPjxwYXRoIGQ9Ik0xNjgwIDAgVjEwODAiLz4KPC9nPgo8cGF0aCBkPSJNODAgNzcwIEMzNjAgNjAwIDU0MCA5MzAgODgwIDY5MCBTMTQ3MCA1NDAgMTg0MCA3MjAiIHN0cm9rZT0idXJsKCNsaW5lKSIgc3Ryb2tlLXdpZHRoPSI3IiBmaWxsPSJub25lIiBvcGFjaXR5PSIuNTUiLz4KPGNpcmNsZSBjeD0iMTQ2MCIgY3k9IjI2MCIgcj0iMjIwIiBmaWxsPSIjMGI1Y2ZmIiBvcGFjaXR5PSIuMTMiLz4KPC9zdmc+" alt=""><span>Neon</span></button>
<button class="wall-card" data-wset="executive"><img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxOTIwIiBoZWlnaHQ9IjEwODAiIHZpZXdCb3g9IjAgMCAxOTIwIDEwODAiPgo8ZGVmcz4KIDxsaW5lYXJHcmFkaWVudCBpZD0iYmciIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBzdG9wLWNvbG9yPSIjMTIxNjFkIi8+PHN0b3Agb2Zmc2V0PSIuNTUiIHN0b3AtY29sb3I9IiMxZTI5MzYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMxMDE1MWMiLz48L2xpbmVhckdyYWRpZW50Pgo8L2RlZnM+CjxyZWN0IHdpZHRoPSIxOTIwIiBoZWlnaHQ9IjEwODAiIGZpbGw9InVybCgjYmcpIi8+CjxwYXRoIGQ9Ik0wIDAgSDgyMCBMMzQwIDEwODAgSDBaIiBmaWxsPSIjMmEzNTQ0IiBvcGFjaXR5PSIuNTUiLz4KPHBhdGggZD0iTTE5MjAgMCBIMTMyMCBMMTU4MCAxMDgwIEgxOTIwWiIgZmlsbD0iIzBiNWNmZiIgb3BhY2l0eT0iLjEzIi8+CjxwYXRoIGQ9Ik0wIDg2MCBMMTkyMCA2NzAgTDE5MjAgMTA4MCBMMCAxMDgwWiIgZmlsbD0iIzBlMTQxYiIgb3BhY2l0eT0iLjU4Ii8+Cjwvc3ZnPg==" alt=""><span>Executiva</span></button>
<button class="wall-card" data-wset="abstract"><img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxOTIwIiBoZWlnaHQ9IjEwODAiIHZpZXdCb3g9IjAgMCAxOTIwIDEwODAiPgo8ZGVmcz4KIDxsaW5lYXJHcmFkaWVudCBpZD0iYmciIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBzdG9wLWNvbG9yPSIjMTAyMTNiIi8+PHN0b3Agb2Zmc2V0PSIuNTUiIHN0b3AtY29sb3I9IiMxOTQ3NmMiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMxNTMxNGYiLz48L2xpbmVhckdyYWRpZW50PgogPHJhZGlhbEdyYWRpZW50IGlkPSJhIj48c3RvcCBzdG9wLWNvbG9yPSIjNjFkNWZmIiBzdG9wLW9wYWNpdHk9Ii42MiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzYxZDVmZiIgc3RvcC1vcGFjaXR5PSIwIi8+PC9yYWRpYWxHcmFkaWVudD4KIDxyYWRpYWxHcmFkaWVudCBpZD0iYiI+PHN0b3Agc3RvcC1jb2xvcj0iIzhiNzJmZiIgc3RvcC1vcGFjaXR5PSIuNDgiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM4YjcyZmYiIHN0b3Atb3BhY2l0eT0iMCIvPjwvcmFkaWFsR3JhZGllbnQ+CjwvZGVmcz4KPHJlY3Qgd2lkdGg9IjE5MjAiIGhlaWdodD0iMTA4MCIgZmlsbD0idXJsKCNiZykiLz4KPGVsbGlwc2UgY3g9IjQ4MCIgY3k9IjMxMCIgcng9IjUyMCIgcnk9IjM5MCIgZmlsbD0idXJsKCNhKSIvPgo8ZWxsaXBzZSBjeD0iMTQ1MCIgY3k9Ijc3MCIgcng9IjU2MCIgcnk9IjQzMCIgZmlsbD0idXJsKCNiKSIvPgo8cGF0aCBkPSJNMCA3NDAgQzMwMCA1OTAgNjUwIDk4MCAxMDUwIDc3MCBTMTU4MCA1ODAgMTkyMCA3NjAgTDE5MjAgMTA4MCBMMCAxMDgwWiIgZmlsbD0iIzEzMzA0YSIgb3BhY2l0eT0iLjU1Ii8+Cjwvc3ZnPg==" alt=""><span>Abstrata</span></button>
</div>
<p><label><input data-randomwall type="checkbox" ${state.prefs.randomWallpaper?"checked":""}> Aleatória a cada abertura</label></p>
</div></div></div>`);$("[data-theme]",r).value=state.prefs.theme;$("[data-theme]",r).onchange=e=>{state.prefs.theme=e.target.value;applyTheme(e.target.value);saveState()};$("[data-bright]",r).oninput=e=>{state.prefs.brightness=Number(e.target.value);applyBrightness();$("#brightness").value=e.target.value;saveState()};
 $$("[data-wset]",r).forEach(b=>{
   if(b.dataset.wset===(state.prefs.wallpaper||"classic"))b.classList.add("selected");
   b.onclick=()=>{$$("[data-wset]",r).forEach(x=>x.classList.remove("selected"));b.classList.add("selected");state.prefs.wallpaper=b.dataset.wset;state.prefs.randomWallpaper=false;$("[data-randomwall]",r).checked=false;applyWallpaper(b.dataset.wset);saveState()};
 });
 $("[data-randomwall]",r).onchange=e=>{state.prefs.randomWallpaper=e.target.checked;saveState()};
 $("[data-profile]",r).onclick=async()=>{const pin=$("[data-pin]",r).value.trim();if(pin&&!/^\d{4,12}$/.test(pin)){alert("PIN inválido.");return}state.profile.name=$("[data-name]",r).value.trim()||"Usuário";if(pin)state.profile.pinHash=await hashPin(pin);saveState();$("#startUser").textContent=state.profile.name;alert("Perfil atualizado.")};return r}
function securityApp(){return wrap(`<div class="panel"><h2>Segurança e diagnóstico</h2><div class="settings-grid"><div class="setting"><h3>Servidor portátil</h3><p>Modo: <b class="${portable?"status-ok":"status-warn"}">${portable?"127.0.0.1 somente":"arquivo/localStorage"}</b></p><p class="muted">O servidor portátil não escuta na rede local.</p></div><div class="setting"><h3>Dados</h3><p>Persistência: <b class="${portable?"status-ok":"status-warn"}">${portable?"pendrive / data/state.json":"perfil do navegador"}</b></p></div><div class="setting"><h3>Limites</h3><p class="muted">Este é um ambiente Web Portable executado dentro do sistema já instalado. Não é um kernel e não substitui Windows/Linux.</p></div></div></div>`)}
function aboutApp(){return wrap(`<div class="panel"><h2>TwoSix 3.0 Remote Real</h2><div class="card"><p>Ambiente operacional web portátil para execução diretamente de um pendrive, sem instalação.</p><p><b>Compatibilidade:</b> launchers incluídos para Windows 32/64 bits e Linux 32/64 bits.</p><p><b>Persistência:</b> quando iniciado pelo launcher, perfil e documentos do TwoSix são gravados na pasta <code>data</code> do próprio pendrive.</p><p><b>Office:</b> Writer, Calc e Slides são ferramentas web internas. Elas não prometem compatibilidade integral com todos os recursos DOCX/XLSX/PPTX ou macros VBA.</p></div><p><b>Copyright:</b> © 2026 Nailson Rodrigues de Lima</p></div>`)}
function openStored(f){if(f.type==="writer"){openApp("writer");const w=windows.get("writer"),r=$(".window-body>div",w);$(".editor",w).innerHTML=f.content||"";r.dataset.fileId=f.id}else if(f.type==="calc"){openApp("calc");const w=windows.get("calc"),r=$(".window-body>div",w),t=$("table",w);r.dataset.fileId=f.id;Object.entries(f.content||{}).forEach(([c,v])=>{const td=$(`[data-cell="${c}"]`,t);if(td){td.textContent=v;td.dataset.raw=v}});recalc(t)}else if(f.type==="slides"){openApp("slides");const w=windows.get("slides"),r=$(".window-body>div",w);r.dataset.fileId=f.id;r._setSlides?.(f.content)}}
function printHtml(html,title){const w=open("","_blank");if(!w){alert("Permita pop-ups.");return}w.document.write(`<!doctype html><meta charset="utf-8"><title>${esc(title)}</title><style>body{font-family:Arial;padding:28px}@page{margin:18mm}</style>${html}`);w.document.close();setTimeout(()=>w.print(),200)}
function sanitize(html){const d=new DOMParser().parseFromString(html,"text/html");$$("script,iframe,object,embed,link,meta",d).forEach(x=>x.remove());$$("*",d).forEach(el=>[...el.attributes].filter(a=>a.name.startsWith("on")||a.name==="srcdoc").forEach(a=>el.removeAttribute(a.name)));return d.body.innerHTML}
function download(name,data,type="application/octet-stream"){const blob=new Blob([data],{type}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),600)}
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js").catch(()=>{});bind();setInterval(tick,1000);boot();
})();